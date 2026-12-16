import { type Page, type Request } from "@playwright/test";

/**
 * A card decline returned by Stripe's PaymentIntent or SetupIntent confirm
 * endpoint. `declineCode` values come from
 * https://docs.stripe.com/declines/codes
 */
export type StripeCardDecline = {
  declineCode: string;
  /**
   * Top-level `error.code`. Most catalog entries are returned as
   * `card_declined` with the catalog value in `decline_code`. A few, such as
   * `expired_card`, are their own error code.
   */
  code: string;
  /** Customer-facing `error.message` Stripe attaches to this decline. */
  message: string;
};

const STRIPE_INTENT_ROUTE =
  /https:\/\/api\.stripe\.com\/v1\/(?:payment_intents|setup_intents)\//;

type DeclinedIntent = {
  intent: Record<string, unknown>;
  error: Record<string, unknown>;
};

/**
 * Intercepts Stripe confirm calls and answers with a card decline.
 *
 * The Payment Element still loads from Stripe. Only the confirm response is
 * replaced, using the intent id and client secret from the outgoing request so
 * Stripe.js accepts the payload and can render it inside the element.
 *
 * A later retrieve of that same intent returns the declined intent. Otherwise
 * Stripe.js can refetch the real, still-unconfirmed intent and clear the error.
 */
export async function mockStripeConfirmDecline(page: Page): Promise<{
  setDecline: (decline: StripeCardDecline) => void;
  confirmCount: () => number;
  seenConfirms: () => string[];
}> {
  let decline: StripeCardDecline | undefined;
  let confirmCount = 0;
  const seenConfirms: string[] = [];
  const declinedIntents = new Map<string, DeclinedIntent>();

  await page.route(STRIPE_INTENT_ROUTE, async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const confirmMatch = url.pathname.match(
      /^\/v1\/(payment_intents|setup_intents)\/((?:pi_|seti_)[^/]+)\/confirm$/,
    );

    if (request.method() === "POST" && confirmMatch) {
      if (!decline) {
        await route.continue();
        return;
      }

      const [, collection, intentId] = confirmMatch;
      const declined = buildDeclinedIntent(
        collection,
        intentId,
        readClientSecret(request),
        decline,
      );
      declinedIntents.set(intentId, declined);
      confirmCount += 1;
      await route.fulfill({
        status: 402,
        contentType: "application/json",
        body: JSON.stringify({ error: declined.error }),
      });
      return;
    }

    const retrieveMatch = url.pathname.match(
      /^\/v1\/(?:payment_intents|setup_intents)\/((?:pi_|seti_)[^/]+)$/,
    );
    if (request.method() === "GET" && retrieveMatch) {
      const declined = declinedIntents.get(retrieveMatch[1]);
      if (declined) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(declined.intent),
        });
        return;
      }
    }

    await route.continue();
  });

  // Record confirm calls Stripe.js sends to a host other than api.stripe.com
  // so a missed mock shows the real URL. Registered last so it runs first,
  // then falls through to the mock above when that route also matches.
  await page.route(
    (url) =>
      url.hostname.endsWith("stripe.com") && url.pathname.includes("/confirm"),
    async (route) => {
      const url = new URL(route.request().url());
      const seen = `${route.request().method()} ${url.hostname}${url.pathname}`;
      if (!seenConfirms.includes(seen)) seenConfirms.push(seen);
      await route.fallback();
    },
  );

  return {
    setDecline: (next) => {
      decline = next;
    },
    confirmCount: () => confirmCount,
    seenConfirms: () => seenConfirms,
  };
}

function buildDeclinedIntent(
  collection: string,
  intentId: string,
  clientSecret: string,
  decline: StripeCardDecline,
): DeclinedIntent {
  const isSetup = collection === "setup_intents";
  const stripeError = {
    type: "card_error",
    code: decline.code,
    decline_code: decline.declineCode,
    message: decline.message,
    doc_url:
      decline.code === "card_declined"
        ? "https://stripe.com/docs/error-codes/card-declined"
        : `https://stripe.com/docs/error-codes/${decline.code.replace(/_/g, "-")}`,
  };

  const intent = {
    id: intentId,
    object: isSetup ? "setup_intent" : "payment_intent",
    status: "requires_payment_method",
    client_secret: clientSecret,
    [isSetup ? "last_setup_error" : "last_payment_error"]: stripeError,
  };

  return {
    intent,
    error: {
      ...stripeError,
      [isSetup ? "setup_intent" : "payment_intent"]: intent,
    },
  };
}

function readClientSecret(request: Request): string {
  const url = new URL(request.url());
  const fromQuery = url.searchParams.get("client_secret");
  if (fromQuery) return fromQuery;

  const body = request.postData() ?? "";
  if (body.startsWith("{")) {
    try {
      const json = JSON.parse(body) as { client_secret?: string };
      if (json.client_secret) return json.client_secret;
    } catch {
      // Fall through to the form-encoded body Stripe.js usually sends.
    }
  }

  const fromForm = new URLSearchParams(body).get("client_secret");
  if (fromForm) return fromForm;

  throw new Error(
    `Stripe confirm request for ${url.pathname} did not include a client_secret`,
  );
}
