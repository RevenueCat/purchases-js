import { expect, type Page } from "@playwright/test";
import { integrationTest } from "./helpers/integration-test";
import {
  enterCreditCardDetails,
  enterEmail,
  getEmailFromUserId,
  getPackageCards,
  getStripePaymentFrame,
  navigateToLandingUrl,
  startPurchaseFlow,
} from "./helpers/test-helpers";
import {
  mockStripeConfirmDecline,
  type StripeCardDecline,
} from "./helpers/stripe-confirm-decline";

const softExpect = expect.configure({ soft: true });

// Stripe's generic_decline test card. Tokenization still succeeds; the mocked
// confirm response is what selects the decline code.
const GENERIC_DECLINE_CARD = "4000 0000 0000 0002";

/**
 * Sample of https://docs.stripe.com/declines/codes.
 *
 * The `element(...)` codes are the ones Stripe.js renders in the Payment
 * Element. `restricted_card` and `do_not_honor` are left blank there, so
 * checkout shows its error modal. The other modal codes only repeat that
 * routing rule, which the Stripe service unit tests already cover.
 *
 * `message` is the `error.message` returned by Stripe's confirm endpoint.
 * `outcome` is what the customer actually sees. Stripe.js often replaces the
 * API message. Some entries are their own `error.code`. The rest come back
 * as `card_declined`.
 */
const STANDALONE_CARD_ERROR_CODES = new Set([
  "expired_card",
  "incorrect_cvc",
  "incorrect_number",
]);

type Outcome = { where: "element" | "modal"; text: string };

const element = (text: string): Outcome => ({ where: "element", text });
const modal = (text: string): Outcome => ({ where: "modal", text });

const STRIPE_ELEMENT_DECLINES: Array<{
  decline: StripeCardDecline;
  outcome: Outcome;
}> = [
  decline(
    "card_not_supported",
    "Your card does not support this type of purchase.",
    element("This card type isn't accepted. Try a different card."),
  ),
  decline(
    "card_velocity_exceeded",
    "Your card was declined for making repeated attempts too frequently or exceeding its amount limit.",
    element(
      "Your card was declined for making repeated attempts too frequently.",
    ),
  ),
  decline(
    "do_not_honor",
    "Your card was declined.",
    modal("Your card was declined. Please try a different card."),
  ),
  decline(
    "expired_card",
    "Your card has expired.",
    element("Your card has expired."),
  ),
  decline(
    "fraudulent",
    "Your card was declined.",
    element("Your card was declined."),
  ),
  decline(
    "generic_decline",
    "Your card was declined.",
    element("Your card was declined."),
  ),
  decline(
    "incorrect_cvc",
    "Your card's security code is incorrect.",
    element("Your card's security code is incorrect."),
  ),
  decline(
    "incorrect_number",
    "Your card number is incorrect.",
    element("Your card number is incorrect."),
  ),
  decline(
    "insufficient_funds",
    "Your card has insufficient funds.",
    element("Your card has insufficient funds. Try a different card."),
  ),
  decline(
    "lost_card",
    "Your card was declined.",
    element("Your card was declined."),
  ),
  decline(
    "restricted_card",
    "Your card was declined.",
    modal("Your card has been declined."),
  ),
  decline(
    "stolen_card",
    "Your card was declined.",
    element("Your card was declined."),
  ),
];

function decline(declineCode: string, message: string, outcome: Outcome) {
  return {
    decline: {
      declineCode,
      code: STANDALONE_CARD_ERROR_CODES.has(declineCode)
        ? declineCode
        : "card_declined",
      message,
    },
    outcome,
  };
}

type DeclineExpectation = {
  decline: StripeCardDecline;
  outcome: Outcome;
};

type DeclineMock = {
  setDecline: (decline: StripeCardDecline) => void;
  confirmCount: () => number;
};

integrationTest.describe("Stripe card decline codes", () => {
  integrationTest.describe.configure({ timeout: 120_000 });

  integrationTest.skip(
    ({ browserName }) => browserName !== "chromium",
    "Stripe.js renders these decline messages, so Firefox and WebKit repeat the same check.",
  );

  integrationTest(
    "checks which decline codes the customer sees",
    async ({ page, userId }) => {
      const confirm = await mockStripeConfirmDecline(page);

      page = await navigateToLandingUrl(page, userId);
      const email = getEmailFromUserId(userId);
      const packageCards = await getPackageCards(page);
      await startPurchaseFlow(packageCards[1]);
      await enterEmail(page, email);
      await enterCreditCardDetails(page, GENERIC_DECLINE_CARD);

      const state = { payClick: 0 };
      const elementDeclines = STRIPE_ELEMENT_DECLINES.filter(
        (entry) => entry.outcome?.where !== "modal",
      );
      const modalDeclines = STRIPE_ELEMENT_DECLINES.filter(
        (entry) => entry.outcome?.where === "modal",
      );

      await integrationTest.step("handled by the Payment Element", async () => {
        await checkDeclines(page, confirm, elementDeclines, state);
      });

      await integrationTest.step(
        "shown in the checkout error modal",
        async () => {
          await checkDeclines(page, confirm, modalDeclines, state);
        },
      );
    },
  );
});

async function checkDeclines(
  page: Page,
  confirm: DeclineMock,
  cases: DeclineExpectation[],
  state: { payClick: number },
) {
  for (const { decline: cardDecline, outcome } of cases) {
    confirm.setDecline(cardDecline);
    const confirmsBefore = confirm.confirmCount();
    if (state.payClick > 0) {
      // An inline decline marks the Payment Element incomplete and disables
      // Pay. Clearing the number is what Stripe treats as an edit; filling
      // the same digits again does not. A checkout error modal has to be
      // dismissed before the form can be filled again.
      await rearmCard(page);
    }
    state.payClick += 1;
    // Submitting the form avoids the pay button's layout race: the postal
    // code field slides over it, and a pointer click selects ZIP instead.
    await submitPaymentForm(page);

    await expect
      .poll(() => confirm.confirmCount(), { timeout: 30_000 })
      .toBeGreaterThan(confirmsBefore);

    const expected = expectedSurface(cardDecline.declineCode, outcome);
    const readSurface = () =>
      observedSurface(page, confirm, confirmsBefore, cardDecline.declineCode);
    await softExpect.poll(readSurface, { timeout: 15_000 }).toBe(expected);
  }
}

async function submitPaymentForm(page: Page) {
  const button = page.locator(
    "button[data-testid='PayButton']:not([disabled])",
  );
  await button.waitFor();
  await button.evaluate((submitter: HTMLButtonElement) => {
    submitter.form?.requestSubmit(submitter);
  });
}

function expectedSurface(declineCode: string, outcome: Outcome) {
  return `${declineCode}: ${outcome.where}: ${normalize(outcome.text)}`;
}

async function rearmCard(page: Page) {
  // Unhandled declines replace the form with the checkout error modal.
  const tryAgain = page.getByRole("button", { name: "Try again" });
  if (await tryAgain.isVisible()) {
    await tryAgain.click();
  }

  const number = getStripePaymentFrame(page).getByPlaceholder("1234 1234 1234");
  await number.fill("");
  await number.fill(GENERIC_DECLINE_CARD);
  await expect(
    page.locator("button[data-testid='PayButton']:not([disabled])"),
  ).toBeVisible();
}

type ConfirmProbe = {
  confirmCount: () => number;
};

function normalize(text: string) {
  return text
    .replace(/\u2019/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Where the decline became visible, prefixed with the decline code:
 * `element: …`, `modal: …`, `blank`, or `pending` when confirm has not returned.
 * An open checkout modal hides the form, so it wins over an alert left in the
 * Payment Element.
 */
async function observedSurface(
  page: Page,
  confirm: ConfirmProbe,
  confirmsBefore: number,
  declineCode: string,
): Promise<string> {
  const modal = page.locator(".rcb-modal-message");
  if (await modal.isVisible()) {
    return `${declineCode}: modal: ${normalize(await modal.innerText())}`;
  }

  const alertText = await getStripePaymentFrame(page)
    .locator("[role='alert']:visible")
    .allInnerTexts()
    .catch(() => []);
  const visibleAlerts = alertText
    .map((text) => normalize(text))
    .filter(Boolean);
  if (visibleAlerts.length > 0) {
    return `${declineCode}: element: ${visibleAlerts.join(" | ")}`;
  }

  const ownedError = page.locator(".rcb-payment-method-error");
  if ((await ownedError.count()) > 0) {
    return `${declineCode}: payment-method-error: ${normalize(await ownedError.innerText())}`;
  }

  if (confirm.confirmCount() === confirmsBefore)
    return `${declineCode}: pending`;
  return `${declineCode}: blank`;
}
