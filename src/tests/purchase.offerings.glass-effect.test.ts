import { describe, expect, test } from "vitest";
import { http, HttpResponse } from "msw";
import { configurePurchases, server, testUserId } from "./base.purchases_test";
import { offeringsArray } from "./test-responses";

// Liquid Glass is iOS-only. The backend can send `glass_effect` on a stack
// and in a stack override. Web must accept it and pass the paywall on
// unchanged; purchases-ui-js draws the stack without it.

const glassStack = (glassEffect: object, components: object[] = []) => ({
  type: "stack",
  id: "glass-stack",
  name: "Glass stack",
  components,
  size: { width: { type: "fill" }, height: { type: "fit" } },
  dimension: {
    type: "vertical",
    alignment: "center",
    distribution: "start",
  },
  spacing: 0,
  margin: {},
  padding: {},
  background_color: { light: { type: "hex", value: "#112233" } },
  background: null,
  border: { color: { light: { type: "hex", value: "#445566" } }, width: 2 },
  shape: null,
  shadow: {
    x: 1,
    y: 3,
    radius: 6,
    color: { light: { type: "hex", value: "#778899" } },
  },
  glass_effect: glassEffect,
  overrides: [
    {
      conditions: [{ type: "selected" }],
      properties: {
        glass_effect: {
          style: "clear",
          tint: { light: { type: "hex", value: "#000000" } },
        },
      },
    },
  ],
});

const glassPaywall = {
  id: "glass_paywall",
  default_locale: "en_US",
  components_localizations: { en_US: {} },
  components_config: {
    base: {
      stack: glassStack(
        {
          style: "regular",
          tint: {
            light: { type: "hex", value: "#FFFFFF33" },
            dark: { type: "alias", value: "primary" },
          },
        },
        [glassStack({ style: "clear" })],
      ),
    },
  },
};

describe("getOfferings with glass_effect", () => {
  test("accepts a paywall with glass_effect and keeps it unchanged", async () => {
    server.use(
      http.get(
        `http://localhost:8000/v1/subscribers/${testUserId}/offerings`,
        () =>
          HttpResponse.json({
            current_offering_id: "offering_1",
            offerings: [
              { ...offeringsArray[0], paywall_components: glassPaywall },
            ],
          }),
      ),
    );
    const purchases = configurePurchases();

    const offerings = await purchases.getOfferings();

    expect(offerings.current?.hasPaywall).toBe(true);
    expect(offerings.current?.paywallComponents).toStrictEqual(glassPaywall);
  });
});
