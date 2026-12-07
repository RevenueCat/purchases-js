import "@testing-library/jest-dom";
import { render } from "@testing-library/svelte";
import { describe, expect, test } from "vitest";
import { writable } from "svelte/store";
import PaddleOrderSummary from "../../ui/organisms/paddle-order-summary.svelte";
import {
  brandingInfo,
  rcPackage,
  subscriptionOption,
} from "../../stories/fixtures";
import { translatorContextKey } from "../../ui/localization/constants";
import { Translator } from "../../ui/localization/translator";
import { toProductInfoColors } from "../../ui/theme/utils";
import type { BrandingAppearance } from "../../entities/branding";
import type { BrandingInfoResponse } from "../../networking/responses/branding-response";
import type { PaddleCheckoutTotals } from "../../paddle/paddle-service";

const context = new Map(
  Object.entries({
    [translatorContextKey]: writable(new Translator()),
  }),
);

const totals: PaddleCheckoutTotals = {
  currencyCode: "USD",
  subtotalAmount: 0,
  discountAmount: 0,
  taxAmount: 0,
  totalAmount: 0,
  recurringTotalAmount: 7.99,
  productName: null,
  priceName: null,
};

const appearance = (
  colors: Pick<BrandingAppearance, "color_product_info_bg" | "color_form_bg">,
): BrandingAppearance => ({
  color_accent: "#1148B8",
  color_buttons_primary: "#E0B143",
  color_error: "#B0171F",
  color_page_bg: "#ffffff",
  font: "default",
  shapes: "default",
  show_product_description: false,
  ...colors,
});

const withAppearance = (
  brandingAppearance: BrandingAppearance | null,
): BrandingInfoResponse => ({
  ...brandingInfo,
  appearance: brandingAppearance,
});

const TEXT_COLOR_KEYS = [
  "grey-text-dark",
  "grey-text-light",
  "grey-ui-light",
] as const;

const renderSummaryTextColors = (
  summaryBrandingInfo: BrandingInfoResponse | null,
) => {
  const { container } = render(PaddleOrderSummary, {
    props: {
      brandingInfo: summaryBrandingInfo,
      productDetails: rcPackage.product,
      purchaseOption: subscriptionOption,
      totals,
    },
    context,
  });
  const root = container.querySelector<HTMLElement>(".rcb-paddle-summary");
  const declarations = new Map(
    (root?.getAttribute("style") ?? "")
      .split(";")
      .map((declaration) => declaration.split(":").map((part) => part.trim()))
      .filter(([name, value]) => name && value)
      .map(([name, value]) => [name, value]),
  );
  return Object.fromEntries(
    TEXT_COLOR_KEYS.map((key) => [key, declarations.get(`--rc-color-${key}`)]),
  );
};

const productInfoTextColors = (
  brandingAppearance: BrandingAppearance | null,
) => {
  const colors = toProductInfoColors(brandingAppearance);
  return Object.fromEntries(TEXT_COLOR_KEYS.map((key) => [key, colors[key]]));
};

describe("PaddleOrderSummary card text colors", () => {
  test.each([
    {
      name: "both backgrounds light",
      brandingAppearance: appearance({
        color_product_info_bg: "#EFF3FA",
        color_form_bg: "#FFFFFF",
      }),
    },
    {
      name: "both backgrounds dark",
      brandingAppearance: appearance({
        color_product_info_bg: "#1A1A2E",
        color_form_bg: "#13243A",
      }),
    },
    { name: "no appearance", brandingAppearance: null },
  ])("match the product info panel when $name", ({ brandingAppearance }) => {
    expect(renderSummaryTextColors(withAppearance(brandingAppearance))).toEqual(
      productInfoTextColors(brandingAppearance),
    );
  });

  test("match the product info panel when branding info is missing", () => {
    expect(renderSummaryTextColors(null)).toEqual(productInfoTextColors(null));
  });

  test("are light on a dark form background inside a light product info panel", () => {
    expect(
      renderSummaryTextColors(
        withAppearance(
          appearance({
            color_product_info_bg: "#EFF3FA",
            color_form_bg: "#13243A",
          }),
        ),
      ),
    ).toEqual({
      "grey-text-dark": "rgb(255,255,255)",
      "grey-text-light": "rgba(255,255,255,0.70)",
      "grey-ui-light": "rgba(255,255,255,0.1)",
    });
  });

  test("are dark on a light form background inside a dark product info panel", () => {
    expect(
      renderSummaryTextColors(
        withAppearance(
          appearance({
            color_product_info_bg: "#13243A",
            color_form_bg: "#FFFFFF",
          }),
        ),
      ),
    ).toEqual({
      "grey-text-dark": "rgb(0,0,0)",
      "grey-text-light": "rgba(0,0,0,0.70)",
      "grey-ui-light": "rgba(0,0,0,0.1)",
    });
  });
});
