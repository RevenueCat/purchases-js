import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/svelte";
import { describe, test, expect, vi, beforeEach, afterEach } from "vitest";
import PaddlePurchasesUI from "../../ui/paddle-purchases-ui.svelte";
import {
  brandingInfo,
  rcPackage,
  subscriptionOption,
  subscriptionOptionWithDiscount,
  subscriptionOptionWithSingleMonthIntroPriceRecurring,
  subscriptionOptionWithSingleWeekIntroPriceRecurring,
  subscriptionOptionWithSingleWeekWithTrialAndIntroPriceRecurring,
  subscriptionOptionWithTrial,
} from "../../stories/fixtures";
import { createEventsTrackerMock } from "../mocks/events-tracker-mock-provider";
import { eventsTrackerContextKey } from "../../ui/constants";
import { translatorContextKey } from "../../ui/localization/constants";
import { Translator } from "../../ui/localization/translator";
import { writable } from "svelte/store";
import type { PaddleService } from "../../paddle/paddle-service";
import type { PaddleCheckoutStartResponse } from "../../networking/responses/checkout-start-response";
import type { OperationSessionSuccessfulResult } from "../../helpers/purchase-operation-helper";
import {
  PurchaseFlowError,
  PurchaseFlowErrorCode,
} from "../../helpers/purchase-operation-helper";
import type { ComponentProps } from "svelte";
import type { BrandingAppearance } from "../../entities/branding";
import type { SubscriptionOption } from "../../entities/offerings";
import { PeriodUnit } from "../../helpers/duration-helper";

const eventsTrackerMock = createEventsTrackerMock();

const defaultContext = new Map(
  Object.entries({
    [eventsTrackerContextKey]: eventsTrackerMock,
    [translatorContextKey]: writable(new Translator()),
  }),
);

const paddleCheckoutStartResponse: PaddleCheckoutStartResponse = {
  operation_session_id: "test-operation-session-id",
  gateway_params: null,
  management_url: null,
  paddle_billing_params: {
    client_side_token: "test-client-side-token",
    is_sandbox: true,
    transaction_id: "test-transaction-id",
  },
};

const operationSessionSuccessfulResult: OperationSessionSuccessfulResult = {
  redemptionInfo: null,
  operationSessionId: "test-operation-session-id",
  storeTransactionIdentifier: "test-store-transaction-id",
  productIdentifier: "test-product-id",
  purchaseDate: new Date("2024-01-01"),
};

const createPaddleServiceMock = ({
  inlineCheckoutEnabled = false,
}: { inlineCheckoutEnabled?: boolean } = {}): PaddleService => {
  // The backend gates inline checkout per project via inline_checkout_enabled
  // on the checkout start response's paddle_billing_params; the UI derives its
  // presentation mode from it.
  const startResponse: PaddleCheckoutStartResponse = {
    ...paddleCheckoutStartResponse,
    paddle_billing_params: {
      ...paddleCheckoutStartResponse.paddle_billing_params,
      inline_checkout_enabled: inlineCheckoutEnabled,
    },
  };
  return {
    startCheckout: vi.fn().mockResolvedValue(startResponse),
    purchase: vi.fn().mockResolvedValue(operationSessionSuccessfulResult),
    closeCheckout: vi.fn(),
  } as unknown as PaddleService;
};

const baseProps: ComponentProps<PaddlePurchasesUI> = {
  brandingInfo,
  eventsTracker: eventsTrackerMock,
  selectedLocale: "en",
  defaultLocale: "en",
  customTranslations: {},
  isInElement: false,
  skipSuccessPage: false,
  onClose: vi.fn(),
  onFinished: vi.fn(),
  onError: vi.fn(),
  productDetails: rcPackage.product,
  rcPackage,
  appUserId: "test-app-user-id",
  purchaseOption: subscriptionOption,
  customerEmail: undefined,
  metadata: undefined,
  unmountPaddlePurchaseUi: vi.fn(),
  paddleService: createPaddleServiceMock(),
};

const continueButtonRegex = /continue/i;

describe("PaddlePurchasesUI", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset document styles
    document.documentElement.style.height = "";
    document.documentElement.style.overflow = "";
    document.body.style.height = "";
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  test("calls startCheckout and purchase on mount", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const startCheckoutSpy = vi.spyOn(paddleServiceMock, "startCheckout");
    const purchaseSpy = vi.spyOn(paddleServiceMock, "purchase");

    render(PaddlePurchasesUI, {
      props: { ...baseProps, paddleService: paddleServiceMock },
      context: defaultContext,
    });

    await waitFor(() => {
      expect(startCheckoutSpy).toHaveBeenCalledWith({
        appUserId: "test-app-user-id",
        productId: rcPackage.product.identifier,
        presentedOfferingContext: {
          offeringIdentifier:
            rcPackage.product.presentedOfferingContext.offeringIdentifier,
          targetingContext: null,
          placementIdentifier: null,
        },
        purchaseOption: subscriptionOption,
        customerEmail: undefined,
        metadata: undefined,
        locale: "en",
      });
    });

    await waitFor(() => {
      expect(purchaseSpy).toHaveBeenCalledWith({
        operationSessionId: "test-operation-session-id",
        transactionId: "test-transaction-id",
        onCheckoutLoaded: expect.any(Function),
        onClose: expect.any(Function),
        params: {
          rcPackage,
          purchaseOption: subscriptionOption,
          appUserId: "test-app-user-id",
          presentedOfferingIdentifier:
            rcPackage.product.presentedOfferingContext.offeringIdentifier,
          customerEmail: undefined,
          locale: "en",
        },
      });
    });
  });

  test("passes attributionMetadata to startCheckout when provided", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const startCheckoutSpy = vi.spyOn(paddleServiceMock, "startCheckout");
    const attributionMetadata = {
      fbp: "fb.1.123456789.987654321",
      fbc: "fb.1.123456789.IwAR1234",
    };

    render(PaddlePurchasesUI, {
      props: {
        ...baseProps,
        paddleService: paddleServiceMock,
        attributionMetadata,
      },
      context: defaultContext,
    });

    await waitFor(() => {
      expect(startCheckoutSpy).toHaveBeenCalledWith(
        expect.objectContaining({ attributionMetadata }),
      );
    });
  });

  test("transitions to loading page when checkout is loaded", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    let onCheckoutLoadedCallback: (() => void) | undefined;

    vi.spyOn(paddleServiceMock, "purchase").mockImplementation(
      async (params) => {
        onCheckoutLoadedCallback = params.onCheckoutLoaded;
        if (onCheckoutLoadedCallback) {
          onCheckoutLoadedCallback();
        }
        // Keep promise pending so loading state persists
        return new Promise(() => {});
      },
    );

    render(PaddlePurchasesUI, {
      props: { ...baseProps, paddleService: paddleServiceMock },
      context: defaultContext,
    });

    const loadingText = await screen.findByText("Processing payment");
    expect(loadingText).toBeInTheDocument();
  });

  test("transitions to success page on successful purchase", async () => {
    const paddleServiceMock = createPaddleServiceMock();

    render(PaddlePurchasesUI, {
      props: { ...baseProps, paddleService: paddleServiceMock },
      context: defaultContext,
    });

    const continueButton = await screen.findByRole("button", {
      name: continueButtonRegex,
    });
    expect(continueButton).toBeInTheDocument();
    expect(screen.getByText("Payment complete")).toBeInTheDocument();
  });

  test("calls onFinished with result when skipSuccessPage is true", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const onFinished = vi.fn();

    render(PaddlePurchasesUI, {
      props: {
        ...baseProps,
        skipSuccessPage: true,
        onFinished,
        paddleService: paddleServiceMock,
      },
      context: defaultContext,
    });

    await waitFor(() => {
      expect(onFinished).toHaveBeenCalledWith(operationSessionSuccessfulResult);
    });
  });

  test("calls onFinished when continue button is clicked on success page", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const onFinished = vi.fn();

    render(PaddlePurchasesUI, {
      props: { ...baseProps, onFinished, paddleService: paddleServiceMock },
      context: defaultContext,
    });

    const continueButton = await screen.findByRole("button", {
      name: continueButtonRegex,
    });
    expect(continueButton).toBeInTheDocument();

    continueButton.click();

    await waitFor(() => {
      expect(onFinished).toHaveBeenCalledWith(operationSessionSuccessfulResult);
    });
  });

  test("handles startCheckout error and displays error page", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const onError = vi.fn();
    const startCheckoutError = new PurchaseFlowError(
      PurchaseFlowErrorCode.ErrorSettingUpPurchase,
      "Failed to start checkout",
    );

    vi.spyOn(paddleServiceMock, "startCheckout").mockRejectedValue(
      startCheckoutError,
    );

    render(PaddlePurchasesUI, {
      props: { ...baseProps, onError, paddleService: paddleServiceMock },
      context: defaultContext,
    });

    await waitFor(() => {
      expect(onError).toHaveBeenCalledWith(startCheckoutError);
    });

    const errorPage = await screen.findByText("Something went wrong");
    expect(errorPage).toBeInTheDocument();
    expect(
      screen.getByText(/Purchase not started due to an error /i),
    ).toBeInTheDocument();
  });

  test("handles purchase error and displays error page", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const onError = vi.fn();
    const purchaseError = new PurchaseFlowError(
      PurchaseFlowErrorCode.ErrorChargingPayment,
      "Payment failed",
    );

    vi.spyOn(paddleServiceMock, "purchase").mockRejectedValue(purchaseError);

    render(PaddlePurchasesUI, {
      props: { ...baseProps, onError, paddleService: paddleServiceMock },
      context: defaultContext,
    });

    await waitFor(() => {
      expect(onError).toHaveBeenCalledWith(purchaseError);
    });

    const errorPage = await screen.findByText("Something went wrong");
    expect(errorPage).toBeInTheDocument();
    expect(screen.getByText(/Payment failed/i)).toBeInTheDocument();
  });

  test("handles non-PurchaseFlowError in purchase and converts to PurchaseFlowError", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const onError = vi.fn();
    const genericError = new Error("Generic error");

    vi.spyOn(paddleServiceMock, "purchase").mockRejectedValue(genericError);

    render(PaddlePurchasesUI, {
      props: { ...baseProps, onError, paddleService: paddleServiceMock },
      context: defaultContext,
    });

    await waitFor(() => {
      expect(onError).toHaveBeenCalled();
    });
    const errorArg = onError.mock.calls[0][0];
    expect(errorArg).toBeInstanceOf(PurchaseFlowError);
    expect(errorArg.errorCode).toBe(PurchaseFlowErrorCode.UnknownError);

    const errorPage = await screen.findByText("Something went wrong");
    expect(errorPage).toBeInTheDocument();
    expect(screen.getByText(/An unknown error occurred/i)).toBeInTheDocument();
  });

  test("sets document styles when not in element", async () => {
    const paddleServiceMock = createPaddleServiceMock();

    render(PaddlePurchasesUI, {
      props: { ...baseProps, paddleService: paddleServiceMock },
      context: defaultContext,
    });

    await waitFor(() => {
      expect(document.documentElement.style.height).toBe("100%");
      expect(document.documentElement.style.overflow).toBe("hidden");
      expect(document.body.style.height).toBe("100%");
    });
  });

  test("does not set document styles when in element", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const originalHeight = document.documentElement.style.height;
    const originalOverflow = document.documentElement.style.overflow;
    const originalBodyHeight = document.body.style.height;

    render(PaddlePurchasesUI, {
      props: {
        ...baseProps,
        isInElement: true,
        paddleService: paddleServiceMock,
      },
      context: defaultContext,
    });

    await waitFor(() => {
      expect(document.documentElement.style.height).toBe(originalHeight);
      expect(document.documentElement.style.overflow).toBe(originalOverflow);
      expect(document.body.style.height).toBe(originalBodyHeight);
    });
  });

  test("restores document styles on unmount when not in element", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    document.documentElement.style.height = "auto";
    document.documentElement.style.overflow = "visible";
    document.body.style.height = "auto";

    const { unmount } = render(PaddlePurchasesUI, {
      props: { ...baseProps, paddleService: paddleServiceMock },
      context: defaultContext,
    });

    expect(document.documentElement.style.height).toBe("100%");
    expect(document.documentElement.style.overflow).toBe("hidden");
    expect(document.body.style.height).toBe("100%");

    unmount();

    expect(document.documentElement.style.height).toBe("auto");
    expect(document.documentElement.style.overflow).toBe("visible");
    expect(document.body.style.height).toBe("auto");
  });

  test("calls unmountPaddlePurchaseUi when the button is clicked on the error page", async () => {
    const unmountPaddlePurchaseUi = vi.fn();
    const paddleServiceMock = createPaddleServiceMock();
    const onError = vi.fn();
    const purchaseError = new PurchaseFlowError(
      PurchaseFlowErrorCode.ErrorChargingPayment,
      "Payment failed",
    );

    vi.spyOn(paddleServiceMock, "purchase").mockRejectedValue(purchaseError);

    render(PaddlePurchasesUI, {
      props: {
        ...baseProps,
        onError,
        unmountPaddlePurchaseUi,
        paddleService: paddleServiceMock,
      },
      context: defaultContext,
    });

    await waitFor(() => {
      expect(onError).toHaveBeenCalledWith(purchaseError);
    });

    const errorPage = await screen.findByText("Something went wrong");
    expect(errorPage).toBeInTheDocument();
    expect(screen.getByText(/Payment failed/i)).toBeInTheDocument();
    screen.logTestingPlaygroundURL();

    const backButton = screen.getByRole("button", { name: /try again/i });
    backButton.click();
    expect(unmountPaddlePurchaseUi).toHaveBeenCalled();
  });

  test("passes discountCode to purchase when provided", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const purchaseSpy = vi.spyOn(paddleServiceMock, "purchase");

    render(PaddlePurchasesUI, {
      props: {
        ...baseProps,
        paddleService: paddleServiceMock,
        discountCode: "SAVE10",
      },
      context: defaultContext,
    });

    await waitFor(() => {
      expect(purchaseSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          params: expect.objectContaining({ discountCode: "SAVE10" }),
        }),
      );
    });
  });

  test("passes customerEmail and metadata to startCheckout", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const startCheckoutSpy = vi.spyOn(paddleServiceMock, "startCheckout");
    const customerEmail = "test@example.com";
    const metadata = { utm_source: "test" };

    render(PaddlePurchasesUI, {
      props: {
        ...baseProps,
        paddleService: paddleServiceMock,
        customerEmail,
        metadata,
      },
      context: defaultContext,
    });

    await waitFor(() => {
      expect(startCheckoutSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          customerEmail,
          metadata,
        }),
      );
    });
  });

  test("Sandbox banner not shown when the startCheckout response returns is_sandbox as false", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const nonSandboxResponse: PaddleCheckoutStartResponse = {
      ...paddleCheckoutStartResponse,
      paddle_billing_params: {
        ...paddleCheckoutStartResponse.paddle_billing_params,
        is_sandbox: false,
      },
    };

    vi.spyOn(paddleServiceMock, "startCheckout").mockResolvedValue(
      nonSandboxResponse,
    );

    render(PaddlePurchasesUI, {
      props: {
        ...baseProps,
        paddleService: paddleServiceMock,
      },
      context: defaultContext,
    });

    expect(paddleServiceMock.startCheckout).toHaveBeenCalled();

    // Wait for success page to render
    const continueButton = await screen.findByRole("button", {
      name: continueButtonRegex,
    });
    expect(continueButton).toBeInTheDocument();

    const sandboxBanner = document.querySelector(".rcb-ui-sandbox-banner");
    expect(sandboxBanner).not.toBeInTheDocument();
  });

  test("Sandbox banner shown when the startCheckout response returns is_sandbox as true", async () => {
    const paddleServiceMock = createPaddleServiceMock();
    const sandboxResponse: PaddleCheckoutStartResponse = {
      ...paddleCheckoutStartResponse,
      paddle_billing_params: {
        ...paddleCheckoutStartResponse.paddle_billing_params,
        is_sandbox: true,
      },
    };

    vi.spyOn(paddleServiceMock, "startCheckout").mockResolvedValue(
      sandboxResponse,
    );

    render(PaddlePurchasesUI, {
      props: {
        ...baseProps,
        paddleService: paddleServiceMock,
      },
      context: defaultContext,
    });

    expect(paddleServiceMock.startCheckout).toHaveBeenCalled();

    const sandboxBanner = await screen.findByText("SANDBOX");
    expect(sandboxBanner).toBeInTheDocument();
  });

  describe("inline checkout (gated by paddle_billing_params.inline_checkout_enabled)", () => {
    test("renders the inline checkout container when enabled", async () => {
      const paddleServiceMock = createPaddleServiceMock({
        inlineCheckoutEnabled: true,
      });
      // Keep purchase pending so the inline container stays mounted.
      vi.spyOn(paddleServiceMock, "purchase").mockImplementation(
        async () => new Promise(() => {}),
      );

      render(PaddlePurchasesUI, {
        props: {
          ...baseProps,
          paddleService: paddleServiceMock,
        },
        context: defaultContext,
      });

      const container = await screen.findByTestId(
        "paddle-inline-checkout-container",
      );
      expect(container).toBeInTheDocument();
    });

    test("calls purchase with displayMode inline when enabled", async () => {
      const paddleServiceMock = createPaddleServiceMock({
        inlineCheckoutEnabled: true,
      });
      const purchaseSpy = vi.spyOn(paddleServiceMock, "purchase");

      render(PaddlePurchasesUI, {
        props: {
          ...baseProps,
          paddleService: paddleServiceMock,
        },
        context: defaultContext,
      });

      await waitFor(() => {
        expect(purchaseSpy).toHaveBeenCalledWith(
          expect.objectContaining({ displayMode: "inline" }),
        );
      });
    });

    const brandingWithPageBg = (color: string) => ({
      ...brandingInfo,
      appearance: {
        ...(brandingInfo.appearance ?? ({} as BrandingAppearance)),
        color_page_bg: color,
      },
    });

    test("passes a light theme when the page background is light", async () => {
      const paddleServiceMock = createPaddleServiceMock({
        inlineCheckoutEnabled: true,
      });
      const purchaseSpy = vi.spyOn(paddleServiceMock, "purchase");

      render(PaddlePurchasesUI, {
        props: {
          ...baseProps,
          brandingInfo: brandingWithPageBg("#ffffff"),
          paddleService: paddleServiceMock,
        },
        context: defaultContext,
      });

      await waitFor(() => {
        expect(purchaseSpy).toHaveBeenCalledWith(
          expect.objectContaining({ theme: "light" }),
        );
      });
    });

    test("passes a dark theme when the page background is dark", async () => {
      const paddleServiceMock = createPaddleServiceMock({
        inlineCheckoutEnabled: true,
      });
      const purchaseSpy = vi.spyOn(paddleServiceMock, "purchase");

      render(PaddlePurchasesUI, {
        props: {
          ...baseProps,
          brandingInfo: brandingWithPageBg("#101010"),
          paddleService: paddleServiceMock,
        },
        context: defaultContext,
      });

      await waitFor(() => {
        expect(purchaseSpy).toHaveBeenCalledWith(
          expect.objectContaining({ theme: "dark" }),
        );
      });
    });

    test("shows the processing state and hides the container after checkout completes", async () => {
      const paddleServiceMock = createPaddleServiceMock({
        inlineCheckoutEnabled: true,
      });
      // Drive the onCheckoutCompleted callback, then keep the promise pending
      // so the processing (polling) state stays on screen.
      vi.spyOn(paddleServiceMock, "purchase").mockImplementation(
        async (params) => {
          params.onCheckoutCompleted?.();
          return new Promise(() => {});
        },
      );

      render(PaddlePurchasesUI, {
        props: {
          ...baseProps,
          paddleService: paddleServiceMock,
        },
        context: defaultContext,
      });

      const loadingText = await screen.findByText("Processing payment");
      expect(loadingText).toBeInTheDocument();
      expect(
        screen.queryByTestId("paddle-inline-checkout-container"),
      ).not.toBeInTheDocument();
    });

    test("does not render the inline container or pass displayMode by default", async () => {
      const paddleServiceMock = createPaddleServiceMock();
      const purchaseSpy = vi.spyOn(paddleServiceMock, "purchase");

      render(PaddlePurchasesUI, {
        props: { ...baseProps, paddleService: paddleServiceMock },
        context: defaultContext,
      });

      await waitFor(() => {
        expect(purchaseSpy).toHaveBeenCalled();
      });
      expect(purchaseSpy.mock.calls[0][0]).not.toHaveProperty("displayMode");
      expect(
        screen.queryByTestId("paddle-inline-checkout-container"),
      ).not.toBeInTheDocument();
    });

    test("renders a return button that invokes onClose when not in an element", async () => {
      const paddleServiceMock = createPaddleServiceMock({
        inlineCheckoutEnabled: true,
      });
      vi.spyOn(paddleServiceMock, "purchase").mockImplementation(
        async () => new Promise(() => {}),
      );
      const onClose = vi.fn();

      render(PaddlePurchasesUI, {
        props: {
          ...baseProps,
          onClose,
          paddleService: paddleServiceMock,
        },
        context: defaultContext,
      });

      const returnButton = await screen.findByTestId("paddle-return-button");
      returnButton.click();
      // Inline cancel tears down Paddle's iframe via Checkout.close(), then
      // runs the normal close flow.
      expect(paddleServiceMock.closeCheckout).toHaveBeenCalled();
      expect(onClose).toHaveBeenCalled();
    });

    test("does not render the return button when embedded in an element", async () => {
      const paddleServiceMock = createPaddleServiceMock({
        inlineCheckoutEnabled: true,
      });
      vi.spyOn(paddleServiceMock, "purchase").mockImplementation(
        async () => new Promise(() => {}),
      );

      render(PaddlePurchasesUI, {
        props: {
          ...baseProps,
          isInElement: true,
          paddleService: paddleServiceMock,
        },
        context: defaultContext,
      });

      // Wait for the inline container to mount, then assert no return affordance.
      await screen.findByTestId("paddle-inline-checkout-container");
      expect(
        screen.queryByTestId("paddle-return-button"),
      ).not.toBeInTheDocument();
    });

    test("does not render the return button when hideBackButton is true", async () => {
      const paddleServiceMock = createPaddleServiceMock({
        inlineCheckoutEnabled: true,
      });
      vi.spyOn(paddleServiceMock, "purchase").mockImplementation(
        async () => new Promise(() => {}),
      );

      render(PaddlePurchasesUI, {
        props: {
          ...baseProps,
          hideBackButton: true,
          paddleService: paddleServiceMock,
        },
        context: defaultContext,
      });

      await screen.findByTestId("paddle-inline-checkout-container");
      expect(
        screen.queryByTestId("paddle-return-button"),
      ).not.toBeInTheDocument();
    });

    test("passes onCheckoutTotals to purchase when inline", async () => {
      const paddleServiceMock = createPaddleServiceMock({
        inlineCheckoutEnabled: true,
      });
      const purchaseSpy = vi.spyOn(paddleServiceMock, "purchase");

      render(PaddlePurchasesUI, {
        props: {
          ...baseProps,
          paddleService: paddleServiceMock,
        },
        context: defaultContext,
      });

      await waitFor(() => {
        expect(purchaseSpy).toHaveBeenCalledWith(
          expect.objectContaining({ onCheckoutTotals: expect.any(Function) }),
        );
      });
    });

    test("renders the tax breakdown from Paddle totals", async () => {
      const paddleServiceMock = createPaddleServiceMock({
        inlineCheckoutEnabled: true,
      });
      // Report totals (incl. tax) the way Paddle's checkout.loaded event does,
      // then keep the checkout open so the summary stays on screen.
      vi.spyOn(paddleServiceMock, "purchase").mockImplementation(
        async (params) => {
          params.onCheckoutTotals?.({
            currencyCode: "USD",
            subtotalAmount: 8.26,
            discountAmount: 0,
            taxAmount: 1.74,
            totalAmount: 10,
            recurringTotalAmount: 10,
            productName: "Premium",
            priceName: "monthly",
          });
          return new Promise(() => {});
        },
      );

      render(PaddlePurchasesUI, {
        props: {
          ...baseProps,
          paddleService: paddleServiceMock,
        },
        context: defaultContext,
      });

      // The subtotal (excl. tax) only renders when the tax breakdown is shown,
      // i.e. when we feed Paddle's calculated totals into the price breakdown.
      await screen.findByText("Total due today");
      expect(document.body).toHaveTextContent("USD 8.26");
    });

    describe("order summary discount row", () => {
      const renderWithDiscount = (discountAmount: number) => {
        const paddleServiceMock = createPaddleServiceMock({
          inlineCheckoutEnabled: true,
        });
        vi.spyOn(paddleServiceMock, "purchase").mockImplementation(
          async (params) => {
            params.onCheckoutTotals?.({
              currencyCode: "USD",
              subtotalAmount: 8.39,
              discountAmount,
              taxAmount: 1.2,
              totalAmount: 7.49,
              recurringTotalAmount: null,
              productName: "Premium",
              priceName: null,
            });
            return new Promise(() => {});
          },
        );

        render(PaddlePurchasesUI, {
          props: {
            ...baseProps,
            paddleService: paddleServiceMock,
          },
          context: defaultContext,
        });
      };

      test("shows the discount so the breakdown adds up to the total", async () => {
        renderWithDiscount(2.1);

        await screen.findByText("Total due today");
        expect(screen.getByText("Discount")).toBeInTheDocument();
        expect(document.body).toHaveTextContent("-USD 2.10");
      });

      test("hides the discount row when no discount applies", async () => {
        renderWithDiscount(0);

        await screen.findByText("Total due today");
        expect(screen.queryByText("Discount")).not.toBeInTheDocument();
      });
    });

    describe("order summary next billing date", () => {
      // Paddle doesn't expose the renewal date through checkout events, so the
      // summary derives it from the purchase option. It must count from the
      // intro/trial phase when there is one, not the base period.
      const renderWithTotals = ({
        purchaseOption,
        totalAmount = 3,
        recurringTotalAmount = 20,
        selectedLocale = "en",
      }: {
        purchaseOption: ComponentProps<PaddlePurchasesUI>["purchaseOption"];
        // Paddle reports the same figure for both when there is no offer phase,
        // so tests for the plain case must pass a matching pair.
        totalAmount?: number;
        recurringTotalAmount?: number | null;
        selectedLocale?: string;
      }) => {
        const paddleServiceMock = createPaddleServiceMock({
          inlineCheckoutEnabled: true,
        });
        vi.spyOn(paddleServiceMock, "purchase").mockImplementation(
          async (params) => {
            params.onCheckoutTotals?.({
              currencyCode: "USD",
              subtotalAmount: totalAmount,
              discountAmount: 0,
              taxAmount: 0,
              totalAmount,
              recurringTotalAmount,
              productName: "Premium",
              priceName: "Monthly sub",
            });
            // Keep the checkout open so the summary stays mounted.
            return new Promise(() => {});
          },
        );

        return render(PaddlePurchasesUI, {
          props: {
            ...baseProps,
            purchaseOption,
            selectedLocale,
            paddleService: paddleServiceMock,
          },
          context: defaultContext,
        });
      };

      beforeEach(() => {
        vi.useFakeTimers({ shouldAdvanceTime: true });
        vi.setSystemTime(new Date("2026-08-07T12:00:00Z"));
      });

      afterEach(() => {
        vi.useRealTimers();
      });

      test("counts from the intro price period, not the base period", async () => {
        // 1-week intro at $1.49, then $20.00/month. The next charge lands a week
        // out (Aug 14), not a month out (Sep 7).
        renderWithTotals({
          purchaseOption: subscriptionOptionWithSingleWeekIntroPriceRecurring,
        });

        expect(
          await screen.findByText("Due on August 14, 2026"),
        ).toBeInTheDocument();
        expect(
          screen.queryByText("Due on September 7, 2026"),
        ).not.toBeInTheDocument();
      });

      test("describes the intro window and the price it steps up to", async () => {
        renderWithTotals({
          purchaseOption: subscriptionOptionWithSingleWeekIntroPriceRecurring,
        });

        // Not "billed monthly", which would read as $3.00/month next to the
        // headline amount while the customer is still in the intro week.
        await waitFor(() => {
          expect(document.body).toHaveTextContent(
            "first week, then USD 20.00 monthly",
          );
        });
        expect(screen.queryByText("billed monthly")).not.toBeInTheDocument();
      });

      test("shows the recurring price on the product row", async () => {
        renderWithTotals({
          purchaseOption: subscriptionOptionWithSingleWeekIntroPriceRecurring,
        });

        // "/ month" describes the recurring price, so the row pairs it with
        // $20.00 rather than today's $3.00 intro total.
        await screen.findByText("Due on August 14, 2026");
        expect(document.body).toHaveTextContent("USD 20.00");
      });

      describe("product row period", () => {
        const withBasePeriod = (
          option: SubscriptionOption,
          number: number,
          unit: PeriodUnit,
        ): SubscriptionOption => ({
          ...option,
          base: { ...option.base, period: { number, unit } },
        });

        const productRowPrice = async () => {
          await screen.findByText("Total due today");
          return document.querySelector(".rcb-paddle-summary-product-price");
        };

        test("keeps the bare unit for a one-unit plan", async () => {
          renderWithTotals({
            purchaseOption: subscriptionOption,
            totalAmount: 20,
          });

          expect(await productRowPrice()).toHaveTextContent(
            "USD 20.00 / month",
          );
        });

        test("includes the count for a multi-month plan with a trial", async () => {
          renderWithTotals({
            purchaseOption: withBasePeriod(
              subscriptionOptionWithTrial,
              3,
              PeriodUnit.Month,
            ),
            totalAmount: 0,
            recurringTotalAmount: 37.99,
          });

          expect(await productRowPrice()).toHaveTextContent(
            "USD 37.99 / 3 months",
          );
        });

        test("includes the count for a multi-week plan", async () => {
          renderWithTotals({
            purchaseOption: withBasePeriod(
              subscriptionOption,
              2,
              PeriodUnit.Week,
            ),
            totalAmount: 20,
          });

          expect(await productRowPrice()).toHaveTextContent(
            "USD 20.00 / 2 weeks",
          );
        });

        test("uses the translated plural for a non-English locale", async () => {
          renderWithTotals({
            purchaseOption: withBasePeriod(
              subscriptionOption,
              3,
              PeriodUnit.Month,
            ),
            totalAmount: 20,
            selectedLocale: "de",
          });

          await screen.findByText(/^Fällig am /);
          expect(
            document.querySelector(".rcb-paddle-summary-product-price"),
          ).toHaveTextContent("/ 3 Monate");
        });
      });

      test("counts from the trial period when the option has a free trial", async () => {
        renderWithTotals({ purchaseOption: subscriptionOptionWithTrial });

        expect(
          await screen.findByText("Due on August 14, 2026"),
        ).toBeInTheDocument();
      });

      test("counts from the base period when there is no intro or trial", async () => {
        // Nothing steps up, so Paddle reports the same figure for both.
        renderWithTotals({
          purchaseOption: subscriptionOption,
          totalAmount: 20,
        });

        expect(
          await screen.findByText("Due on September 7, 2026"),
        ).toBeInTheDocument();
        expect(await screen.findByText("billed monthly")).toBeInTheDocument();
      });

      test("formats the date for the region, not just the language", async () => {
        // Only language-level translations exist, so the translator resolves
        // en-GB to en. The date still has to follow the region's order.
        renderWithTotals({
          purchaseOption: subscriptionOptionWithSingleWeekIntroPriceRecurring,
          selectedLocale: "en-GB",
        });

        expect(
          await screen.findByText("Due on 14 August 2026"),
        ).toBeInTheDocument();
      });

      test("translates the summary labels for a non-English locale", async () => {
        // "Due on" and "billed" used to be hardcoded English, so a French
        // checkout rendered "Due on 14 août 2026" and "billed mensuel".
        renderWithTotals({
          purchaseOption: subscriptionOptionWithSingleWeekIntroPriceRecurring,
          selectedLocale: "fr",
        });

        expect(
          await screen.findByText("Dû le 14 août 2026"),
        ).toBeInTheDocument();
        expect(document.body).toHaveTextContent(
          "premier 1 semaine, puis 20,00 USD mensuel",
        );
        expect(screen.queryByText(/^Due on /)).not.toBeInTheDocument();
      });

      test("describes a same-length intro that only differs in price", async () => {
        // A first month at $3 against a $20 monthly base: the durations match,
        // so only the amounts reveal the step-up.
        renderWithTotals({
          purchaseOption: subscriptionOptionWithSingleMonthIntroPriceRecurring,
        });

        await waitFor(() => {
          expect(document.body).toHaveTextContent(
            "first month, then USD 20.00 monthly",
          );
        });
        expect(screen.queryByText("billed monthly")).not.toBeInTheDocument();
      });

      test("still describes the future when a discount supersedes a trial and intro", async () => {
        // A discount replaces both the trial and the intro price, so there is
        // no hidden middle phase and the step-up copy is safe to show.
        renderWithTotals({
          purchaseOption: {
            ...subscriptionOptionWithSingleWeekWithTrialAndIntroPriceRecurring,
            discount: subscriptionOptionWithDiscount.discount,
          },
        });

        // 3-month time window discount, so the base price resumes 3 months out.
        expect(
          await screen.findByText("Due on November 7, 2026"),
        ).toBeInTheDocument();
        expect(document.body).toHaveTextContent(
          "first 3 months, then USD 20.00 monthly",
        );
      });

      test("says nothing about the future when a trial precedes a paid intro", async () => {
        // The sequence is trial -> intro -> base, so Paddle's recurring total is
        // not what gets charged next. Better silent than confidently wrong.
        renderWithTotals({
          purchaseOption:
            subscriptionOptionWithSingleWeekWithTrialAndIntroPriceRecurring,
        });

        expect(await screen.findByText("Total due today")).toBeInTheDocument();
        expect(screen.queryByText(/^Due on /)).not.toBeInTheDocument();
        expect(screen.getByText("billed monthly")).toBeInTheDocument();
      });

      test("hides the recurring row when Paddle reports no recurring total", async () => {
        renderWithTotals({
          purchaseOption: subscriptionOptionWithSingleWeekIntroPriceRecurring,
          recurringTotalAmount: null,
        });

        // Total due today still renders; the future-charge row does not.
        expect(await screen.findByText("Total due today")).toBeInTheDocument();
        expect(screen.queryByText(/^Due on /)).not.toBeInTheDocument();
        // Falls back to today's total on the product row, and to the plain
        // cadence label under the headline amount.
        expect(screen.getByText("billed monthly")).toBeInTheDocument();
      });
    });
  });
});
