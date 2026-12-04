import type {
  CheckoutOpenOptions,
  CurrencyCode,
  DisplayMode,
  Paddle,
  PaddleEventData,
  Variant,
  Version,
} from "@paddle/paddle-js";
import {
  initializePaddle as initPaddle,
  CheckoutEventNames,
} from "@paddle/paddle-js";
import { Logger } from "../helpers/logger";
import { ErrorCode, PurchasesError } from "../entities/errors";
import {
  PurchaseFlowError,
  PurchaseFlowErrorCode,
} from "../helpers/purchase-operation-helper";
import type { Backend } from "../networking/backend";
import type {
  Package,
  PurchaseOption,
  PresentedOfferingContext,
  PurchaseMetadata,
} from "../main";
import type {
  AttributionMetadata,
  WorkflowPurchaseContext,
} from "../entities/purchase-params";
import type { CheckoutStatusResponse } from "../networking/responses/checkout-status-response";
import { CheckoutSessionStatus } from "../networking/responses/checkout-status-response";
import { toRedemptionInfo } from "../entities/redemption-info";
import type { OperationSessionSuccessfulResult } from "../helpers/purchase-operation-helper";
import { handleCheckoutSessionFailed } from "../helpers/checkout-error-handler";
import type { PaddleCheckoutStartResponse } from "../networking/responses/checkout-start-response";
import type { PaddleCheckoutSettings } from "../networking/responses/paddle-checkout-settings";
import type { IEventsTracker } from "../behavioural-events/events-tracker";
import type { DiscountPhase, Price } from "../entities/offerings";
import { toDiscountPhaseFromPricePreview } from "./paddle-discount-preview";

interface PaddlePurchaseParams {
  rcPackage: Package;
  purchaseOption: PurchaseOption;
  appUserId: string;
  presentedOfferingIdentifier: string;
  customerEmail?: string;
  locale?: string;
  discountCode?: string;
  /** Paddle discount id (`dsc_...`). Takes precedence over `discountCode`. */
  discountId?: string;
}

interface PaddlePreviewDiscountParams {
  /** Paddle price id (`pri_...`). For Paddle apps this is the RC product identifier. */
  priceId: string;
  /** Paddle discount id (`dsc_...`). */
  discountId: string;
  /**
   * RevenueCat price displayed for the product. The discounted price is
   * derived from it so tax-inclusive pricing stays consistent on the paywall.
   */
  basePrice: Price;
}

/**
 * How Paddle's checkout is presented:
 * - "overlay": Paddle renders its own full-screen modal popup (current default).
 * - "inline": Paddle injects its checkout iframe into a container element we
 *   provide (see {@link PADDLE_INLINE_FRAME_TARGET}), rendered within our own UI.
 */
export type PaddleCheckoutDisplayMode = "overlay" | "inline";

/** Paddle checkout color theme. Mapped from the merchant's branding. */
export type PaddleCheckoutTheme = "light" | "dark";

/**
 * Order totals surfaced by Paddle's checkout events (`checkout.loaded` /
 * `checkout.updated`). Amounts are in major currency units (e.g. 9.99). Lets
 * the inline UI render the same Subtotal/Tax/Total breakdown Paddle's overlay
 * shows, and keep it updated live as the customer enters their address.
 */
export interface PaddleCheckoutTotals {
  currencyCode: string;
  subtotalAmount: number;
  /** Discount taken off the pre-tax subtotal; 0 when no discount applies. */
  discountAmount: number;
  taxAmount: number;
  totalAmount: number;
  /** Recurring total (incl. tax) for the next billing period, if subscription. */
  recurringTotalAmount: number | null;
  /** Product name from Paddle's first checkout item (e.g. "Premium"). */
  productName: string | null;
  /** Price name from Paddle's first checkout item (e.g. "monthly"). */
  priceName: string | null;
}

/**
 * Class name of the container element Paddle injects its inline checkout iframe
 * into. The element must already exist in the DOM when `Checkout.open()` is
 * called. Only relevant when displayMode is "inline".
 */
export const PADDLE_INLINE_FRAME_TARGET = "paddle-checkout-container";

const PADDLE_INLINE_FRAME_INITIAL_HEIGHT = 450;
const PADDLE_INLINE_FRAME_STYLE =
  "width:100%; min-width:312px; background-color:transparent; border:none;";

interface BuildPaddleCheckoutOptionsParams {
  transactionId: string;
  locale: string;
  customerEmail?: string;
  discountCode?: string;
  discountId?: string;
  checkoutSettings?: PaddleCheckoutSettings;
  displayMode?: PaddleCheckoutDisplayMode;
  theme?: PaddleCheckoutTheme;
}

/**
 * Builds the options passed to `Paddle.Checkout.open()`. Defaults to the
 * overlay presentation so existing behavior is unchanged; passing
 * `displayMode: "inline"` additionally sets the frame target/height/style
 * required to embed Paddle's checkout inside our own container.
 */
export function buildPaddleCheckoutOptions({
  transactionId,
  locale,
  customerEmail,
  discountCode,
  discountId,
  checkoutSettings = {},
  displayMode = "overlay",
  theme = "light",
}: BuildPaddleCheckoutOptionsParams): CheckoutOpenOptions {
  const commonSettings = {
    theme,
    variant: "one-page" as Variant,
    locale,
    allowLogout: false,
    showAddDiscounts: false,
    showAddTaxId: false,
    allowDiscountRemoval: false,
    ...checkoutSettings,
  };

  const settings =
    displayMode === "inline"
      ? {
          ...commonSettings,
          displayMode: "inline" as DisplayMode,
          frameTarget: PADDLE_INLINE_FRAME_TARGET,
          frameInitialHeight: PADDLE_INLINE_FRAME_INITIAL_HEIGHT,
          frameStyle: PADDLE_INLINE_FRAME_STYLE,
        }
      : {
          ...commonSettings,
          displayMode: "overlay" as DisplayMode,
        };

  return {
    transactionId,
    settings,
    ...(customerEmail && { customer: { email: customerEmail } }),
    // Paddle accepts either a discount id or a discount code, never both.
    ...(discountId ? { discountId } : discountCode ? { discountCode } : {}),
  };
}

interface PaddlePurchase {
  operationSessionId: string;
  transactionId: string;
  onCheckoutLoaded: () => void;
  params: PaddlePurchaseParams;
  onClose: () => void;
  checkoutSettings?: PaddleCheckoutSettings;
  displayMode?: PaddleCheckoutDisplayMode;
  theme?: PaddleCheckoutTheme;
  /**
   * Invoked with the order totals whenever Paddle reports them
   * (`checkout.loaded` and `checkout.updated`). Used by the inline UI to render
   * the Subtotal/Tax/Total breakdown.
   */
  onCheckoutTotals?: (totals: PaddleCheckoutTotals) => void;
  /**
   * Invoked when Paddle reports the checkout completed, before we close the
   * checkout and start polling the backend for the final status. Lets the UI
   * swap the (now finished) checkout for a processing state — relevant for the
   * inline presentation, where the checkout iframe is otherwise still visible.
   */
  onCheckoutCompleted?: () => void;
}

interface PaddleStartCheckoutParams {
  appUserId: string;
  productId: string;
  presentedOfferingContext: PresentedOfferingContext;
  purchaseOption: PurchaseOption;
  customerEmail?: string;
  externalPurchaseTokenId?: string;
  metadata?: PurchaseMetadata;
  locale?: string;
  attributionMetadata?: AttributionMetadata;
  workflowPurchaseContext?: WorkflowPurchaseContext;
}

export class PaddleService {
  private paddleInstance: Paddle | undefined;
  private readonly backend: Backend;
  private readonly eventsTracker: IEventsTracker;
  private readonly maxNumberAttempts: number;
  private readonly waitMSBetweenAttempts = 1000;

  constructor(
    backend: Backend,
    eventsTracker: IEventsTracker,
    maxNumberAttempts = 30,
  ) {
    this.backend = backend;
    this.eventsTracker = eventsTracker;
    this.maxNumberAttempts = maxNumberAttempts;
  }

  async initializePaddle(token: string, isSandbox: boolean): Promise<Paddle> {
    if (this.paddleInstance?.Initialized) {
      Logger.debugLog(
        "Paddle already initialized, returning existing instance",
      );
      return this.paddleInstance;
    }

    const environment = isSandbox ? "sandbox" : "production";
    try {
      const paddleInstance = await initPaddle({
        token,
        version: "v1" as Version,
        environment,
      });
      if (!paddleInstance) {
        throw new PurchaseFlowError(
          PurchaseFlowErrorCode.UnknownError,
          "Paddle client not found",
        );
      }
      this.paddleInstance = paddleInstance;
      Logger.debugLog(`Paddle initialized with environment: ${environment}`);
      return paddleInstance;
    } catch (error) {
      if (error instanceof PurchaseFlowError) {
        throw error;
      }
      throw new PurchaseFlowError(
        PurchaseFlowErrorCode.UnknownError,
        `Error initializing Paddle: ${error}`,
      );
    }
  }

  getPaddleInstance(): Paddle {
    if (!this.paddleInstance?.Initialized) {
      throw new PurchaseFlowError(
        PurchaseFlowErrorCode.UnknownError,
        "Paddle not initialized.",
      );
    }
    return this.paddleInstance;
  }

  /**
   * Closes Paddle's checkout via `Paddle.Checkout.close()`. For the inline
   * presentation this removes the embedded iframe from the DOM so we can return
   * the user to the previous step (see Paddle's branded inline checkout docs).
   * Safe no-op if Paddle isn't initialized.
   */
  closeCheckout(): void {
    if (this.paddleInstance?.Initialized) {
      this.paddleInstance.Checkout.close();
    }
  }

  /**
   * Initializes Paddle.js without starting a transaction, using the client
   * token returned by the checkout prepare endpoint. Lets callers run price
   * previews before any checkout exists.
   */
  async initializeForPreview(
    productId: string,
    purchaseOption: PurchaseOption,
  ): Promise<Paddle> {
    if (this.paddleInstance?.Initialized) {
      return this.paddleInstance;
    }
    const prepareResponse = await this.backend.postCheckoutPrepare(
      productId,
      purchaseOption,
    );
    const paddleParams = prepareResponse.paddle_billing_params;
    if (!paddleParams) {
      throw new PurchaseFlowError(
        PurchaseFlowErrorCode.ErrorSettingUpPurchase,
        "Checkout prepare response has no Paddle params",
      );
    }
    return this.initializePaddle(
      paddleParams.client_side_token,
      paddleParams.is_sandbox,
    );
  }

  /**
   * Runs `Paddle.PricePreview` for a single price with a discount applied and
   * maps the result to a {@link DiscountPhase}. Resolves to `null` when Paddle
   * applies no discount (unknown, expired or not applicable to the price).
   */
  async previewDiscount({
    priceId,
    discountId,
    basePrice,
    fallbackPeriodDuration = null,
  }: PaddlePreviewDiscountParams & {
    fallbackPeriodDuration?: string | null;
  }): Promise<DiscountPhase | null> {
    const paddleInstance = this.getPaddleInstance();
    const response = await paddleInstance.PricePreview({
      items: [{ priceId, quantity: 1 }],
      discountId,
      currencyCode: basePrice.currency as CurrencyCode,
    });
    return toDiscountPhaseFromPricePreview(
      response,
      fallbackPeriodDuration,
      basePrice,
    );
  }

  async startCheckout({
    appUserId,
    productId,
    presentedOfferingContext,
    purchaseOption,
    customerEmail,
    externalPurchaseTokenId,
    metadata,
    locale,
    attributionMetadata,
    workflowPurchaseContext,
  }: PaddleStartCheckoutParams): Promise<PaddleCheckoutStartResponse> {
    try {
      const traceId = this.eventsTracker.getTraceId();
      const presentedStepId = workflowPurchaseContext?.stepId;
      const urlParameters = workflowPurchaseContext?.urlParameters;
      const startResponse =
        await this.backend.postCheckoutStart<PaddleCheckoutStartResponse>({
          appUserId,
          productId,
          purchaseOption,
          presentedOfferingContext,
          traceId,
          presentedStepId,
          urlParameters,
          customerEmail: customerEmail ?? undefined,
          externalPurchaseTokenId,
          metadata,
          locale,
          attributionMetadata,
        });

      await this.initializePaddle(
        startResponse.paddle_billing_params.client_side_token,
        startResponse.paddle_billing_params.is_sandbox,
      );

      return startResponse;
    } catch (error) {
      if (error instanceof PurchasesError) {
        throw PurchaseFlowError.fromPurchasesError(
          error,
          PurchaseFlowErrorCode.ErrorSettingUpPurchase,
          error.errorCode === ErrorCode.InvalidCredentialsError,
        );
      } else {
        throw new PurchaseFlowError(
          PurchaseFlowErrorCode.UnknownError,
          `Error starting Paddle checkout: ${error}`,
        );
      }
    }
  }

  async purchase({
    operationSessionId,
    transactionId,
    onCheckoutLoaded,
    onClose,
    params,
    checkoutSettings,
    displayMode = "overlay",
    theme = "light",
    onCheckoutTotals,
    onCheckoutCompleted,
  }: PaddlePurchase): Promise<OperationSessionSuccessfulResult> {
    const paddleInstance = this.getPaddleInstance();
    const { customerEmail, locale = "en", discountCode, discountId } = params;

    const forwardTotals = (data: PaddleEventData["data"]) => {
      if (onCheckoutTotals && data?.totals) {
        const item = data.items?.[0];
        onCheckoutTotals({
          currencyCode: data.currency_code,
          subtotalAmount: data.totals.subtotal,
          discountAmount: data.totals.discount,
          taxAmount: data.totals.tax,
          totalAmount: data.totals.total,
          recurringTotalAmount: data.recurring_totals?.total ?? null,
          productName: item?.product?.name ?? null,
          priceName: item?.price_name ?? null,
        });
      }
    };

    return new Promise<OperationSessionSuccessfulResult>((resolve, reject) => {
      paddleInstance.Update({
        eventCallback: async (paddleEventData: PaddleEventData) => {
          const eventName = paddleEventData.name;
          const data = paddleEventData.data;

          try {
            if (eventName === CheckoutEventNames.CHECKOUT_LOADED) {
              onCheckoutLoaded();
              forwardTotals(data);
            } else if (
              eventName === CheckoutEventNames.CHECKOUT_UPDATED ||
              // A code entered in Paddle's form emits these instead of
              // checkout.updated. Both payloads include the new totals.
              eventName === CheckoutEventNames.CHECKOUT_DISCOUNT_APPLIED ||
              eventName === CheckoutEventNames.CHECKOUT_DISCOUNT_REMOVED
            ) {
              // Totals change as the customer enters their address (tax),
              // applies a discount, or removes one.
              forwardTotals(data);
            } else if (eventName === CheckoutEventNames.CHECKOUT_COMPLETED) {
              // Let the UI move to a processing state before we tear down the
              // checkout (matters for inline, where the iframe is still on-page).
              onCheckoutCompleted?.();
              // Close Paddle's checkout (overlay success page / inline frame) so
              // the PaddlePurchaseUi status page is shown while we poll.
              paddleInstance.Checkout.close();
              const checkoutStatus =
                await this.pollOperationStatus(operationSessionId);

              resolve(checkoutStatus);
            } else if (eventName === CheckoutEventNames.CHECKOUT_CLOSED) {
              // Only unmount PaddlePurchaseUi if the user closes Paddle's checkout modal
              // not when this code calls paddleInstance.Checkout.close()
              const paddleInitiatedCheckoutClosedEvent = !!data?.status;
              if (paddleInitiatedCheckoutClosedEvent) {
                onClose();
              }
            }
          } catch (error) {
            paddleInstance.Checkout.close();

            if (error instanceof PurchaseFlowError) {
              reject(error);
            } else if (error instanceof PurchasesError) {
              reject(
                PurchaseFlowError.fromPurchasesError(
                  error,
                  PurchaseFlowErrorCode.UnknownError,
                ),
              );
            } else {
              reject(
                new PurchaseFlowError(
                  PurchaseFlowErrorCode.UnknownError,
                  `Paddle event handler error: ${error}`,
                ),
              );
            }
          }
        },
      });

      const checkoutData = buildPaddleCheckoutOptions({
        transactionId,
        locale,
        customerEmail,
        discountCode,
        discountId,
        checkoutSettings,
        displayMode,
        theme,
      });

      try {
        paddleInstance.Checkout.open(checkoutData);
      } catch (error) {
        reject(
          new PurchaseFlowError(
            PurchaseFlowErrorCode.UnknownError,
            `Failed to open Paddle checkout: ${error}`,
          ),
        );
      }
    });
  }

  private async pollOperationStatus(
    operationSessionId: string | null,
  ): Promise<OperationSessionSuccessfulResult> {
    if (!operationSessionId) {
      throw new PurchaseFlowError(
        PurchaseFlowErrorCode.ErrorSettingUpPurchase,
        "No purchase in progress",
      );
    }

    return new Promise<OperationSessionSuccessfulResult>((resolve, reject) => {
      const checkForOperationStatus = (checkCount = 1) => {
        if (checkCount > this.maxNumberAttempts) {
          reject(
            new PurchaseFlowError(
              PurchaseFlowErrorCode.UnknownError,
              "Max attempts reached trying to get successful purchase status",
            ),
          );
          return;
        }
        this.backend
          .getCheckoutStatus(operationSessionId)
          .then((operationResponse: CheckoutStatusResponse) => {
            const storeTransactionIdentifier =
              operationResponse.operation.store_transaction_identifier;
            const productIdentifier =
              operationResponse.operation.product_identifier;
            const purchaseDate = operationResponse.operation.purchase_date
              ? isNaN(Date.parse(operationResponse.operation.purchase_date))
                ? null
                : new Date(operationResponse.operation.purchase_date)
              : null;
            switch (operationResponse.operation.status) {
              case CheckoutSessionStatus.Started:
              case CheckoutSessionStatus.InProgress:
                setTimeout(() => {
                  checkForOperationStatus(checkCount + 1);
                }, this.waitMSBetweenAttempts);
                break;
              case CheckoutSessionStatus.Succeeded:
                if (
                  !storeTransactionIdentifier ||
                  !productIdentifier ||
                  !purchaseDate
                ) {
                  reject(
                    new PurchaseFlowError(
                      PurchaseFlowErrorCode.UnknownError,
                      "Missing required fields in operation response.",
                    ),
                  );
                  return;
                }
                resolve({
                  redemptionInfo: toRedemptionInfo(operationResponse),
                  operationSessionId,
                  storeTransactionIdentifier: storeTransactionIdentifier ?? "",
                  productIdentifier,
                  purchaseDate: purchaseDate ?? new Date(),
                  attributionMetadata:
                    operationResponse.attribution_metadata ?? undefined,
                });
                return;
              case CheckoutSessionStatus.Failed:
                handleCheckoutSessionFailed(
                  operationResponse.operation.error,
                  reject,
                );
            }
          })
          .catch((error) => {
            if (error instanceof PurchasesError) {
              const purchasesError = PurchaseFlowError.fromPurchasesError(
                error,
                PurchaseFlowErrorCode.NetworkError,
              );
              reject(purchasesError);
            } else {
              reject(
                new PurchaseFlowError(
                  PurchaseFlowErrorCode.NetworkError,
                  `Failed to get checkout status: ${error}`,
                ),
              );
            }
          });
      };

      checkForOperationStatus();
    });
  }
}
