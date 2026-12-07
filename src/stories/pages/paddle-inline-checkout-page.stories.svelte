<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";

  import PaddleInlineCheckoutPage from "../../ui/paddle-inline-checkout-page.svelte";
  import {
    brandingInfo,
    product,
    subscriptionOptionWithTrial,
  } from "../fixtures";
  import type { BrandingInfoResponse } from "../../networking/responses/branding-response";
  import type { PaddleCheckoutTotals } from "../../paddle/paddle-service";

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

  const darkFormBrandingInfo: BrandingInfoResponse = {
    ...brandingInfo,
    appearance: {
      color_accent: "#1148B8",
      color_buttons_primary: "#E0B143",
      color_error: "#B0171F",
      color_form_bg: "#13243A",
      color_page_bg: "#0d1b2a",
      color_product_info_bg: "#EFF3FA",
      font: "default",
      shapes: "default",
      show_product_description: false,
    },
  };

  let { Story } = defineMeta({
    component: PaddleInlineCheckoutPage,
    title: "Pages/PaddleInlineCheckoutPage",
    args: {
      brandingInfo,
      isSandbox: false,
      isInElement: false,
      onClose: () => {},
      productDetails: product,
      purchaseOption: subscriptionOptionWithTrial,
      totals,
      currentPage: "waiting",
      checkoutCompleted: false,
      lastError: null,
      onContinue: () => {},
      closeWithError: () => {},
    },
  });
</script>

<Story name="Default Branding" />

<Story
  name="Dark Form Background In Light Product Info Panel"
  args={{ brandingInfo: darkFormBrandingInfo }}
/>
