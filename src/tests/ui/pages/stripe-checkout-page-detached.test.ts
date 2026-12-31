import { cleanup, render, waitFor } from "@testing-library/svelte";
import { afterEach, describe, expect, test, vi } from "vitest";
import { StripeService } from "../../../stripe/stripe-service";
import StripeCheckoutPage from "../../../ui/pages/stripe-checkout-page.svelte";

const props = () => ({
  stripeBillingParams: {
    stripe_account_id: "account",
    publishable_api_key: "key",
    client_secret: "secret",
    environment: "test",
  },
  onContinue: vi.fn(),
  onError: vi.fn(),
});

const mockCheckouts = () => {
  const checkouts = [0, 1].map(() => ({ mount: vi.fn(), destroy: vi.fn() }));
  const initialize = vi.spyOn(StripeService, "initializeStripeCheckout");
  checkouts.forEach((embeddedCheckout) => {
    initialize.mockResolvedValueOnce({ embeddedCheckout } as never);
  });
  return { checkouts, initialize };
};

describe("StripeCheckoutPage", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test("destroys a checkout removed from the DOM before starting another", async () => {
    const { checkouts, initialize } = mockCheckouts();
    const first = render(StripeCheckoutPage, props());
    await waitFor(() => {
      expect(checkouts[0].mount).toHaveBeenCalled();
    });

    first.container.remove();
    render(StripeCheckoutPage, props());
    await waitFor(() => {
      expect(checkouts[1].mount).toHaveBeenCalled();
    });

    expect(checkouts[0].destroy).toHaveBeenCalledTimes(1);
    expect(checkouts[0].destroy.mock.invocationCallOrder[0]).toBeLessThan(
      initialize.mock.invocationCallOrder[1],
    );
    first.unmount();
    expect(checkouts[0].destroy).toHaveBeenCalledTimes(1);
  });

  test("leaves a checkout that is still in the DOM alone", async () => {
    const { checkouts } = mockCheckouts();
    render(StripeCheckoutPage, props());
    await waitFor(() => {
      expect(checkouts[0].mount).toHaveBeenCalled();
    });

    render(StripeCheckoutPage, props());
    await waitFor(() => {
      expect(checkouts[1].mount).toHaveBeenCalled();
    });

    expect(checkouts[0].destroy).not.toHaveBeenCalled();
  });
});
