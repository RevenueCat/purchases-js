<script lang="ts">
  import { getContext } from "svelte";
  import type { Writable } from "svelte/store";
  import { translatorContextKey } from "../localization/constants";
  import {
    LocalizationKeys,
    supportedLanguages,
  } from "../localization/supportedLanguages";
  import { Translator } from "../localization/translator";
  import Typography from "../atoms/typography.svelte";

  const TERMS_PLACEHOLDER = "__TERMS_OF_SERVICE__";
  const WITHDRAWAL_CONSENT_KEY =
    LocalizationKeys.PaymentEntryPageCheckoutConsentWithdrawal;

  interface Props {
    appName: string | null | undefined;
    termsAndConditionsUrl?: string | null;
    includeWithdrawalConsent?: boolean;
    alignToFirstLine?: boolean;
    checked?: boolean;
    onChange: (checked: boolean) => void;
  }

  let {
    appName,
    termsAndConditionsUrl,
    includeWithdrawalConsent = false,
    alignToFirstLine = false,
    checked = $bindable(false),
    onChange,
  }: Props = $props();

  const translator = getContext<Writable<Translator>>(translatorContextKey);

  const termsLabel = $derived(
    $translator.translate(
      LocalizationKeys.PaymentEntryPageCheckoutConsentTermsOfService,
    ),
  );

  const withdrawalConsentText = $derived(
    $translator.translate(WITHDRAWAL_CONSENT_KEY) ||
      supportedLanguages.en[WITHDRAWAL_CONSENT_KEY],
  );

  const agreementParts = $derived.by(() => {
    const agreement = $translator.translate(
      appName
        ? LocalizationKeys.PaymentEntryPageCheckoutConsentAgreement
        : LocalizationKeys.PaymentEntryPageCheckoutConsentAgreementWithoutAppName,
      {
        appName,
        termsOfService: TERMS_PLACEHOLDER,
      },
    );
    const [before = "", after = ""] = agreement.split(TERMS_PLACEHOLDER);
    return { before, after };
  });

  const handleChange = (event: Event) => {
    const target = event.currentTarget as HTMLInputElement;
    checked = target.checked;
    onChange(target.checked);
  };
</script>

<label
  class="rcb-checkout-consent"
  class:rcb-checkout-consent-first-line={alignToFirstLine}
  dir={includeWithdrawalConsent ? "auto" : undefined}
  data-testid="CheckoutConsent"
>
  <span class="rcb-checkout-consent-checkbox-target">
    <input
      type="checkbox"
      class="rcb-checkout-consent-checkbox"
      data-testid="CheckoutConsentCheckbox"
      {checked}
      onchange={handleChange}
    />
  </span>
  <Typography size="body-small">
    {#if termsAndConditionsUrl}
      {agreementParts.before}<a
        href={termsAndConditionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="CheckoutConsentTermsLink"
        onclick={(event) => event.stopPropagation()}
      >
        {termsLabel}
      </a>{agreementParts.after}
    {/if}
    {#if includeWithdrawalConsent}
      {#if termsAndConditionsUrl}
        {" "}<bdi>{withdrawalConsentText}</bdi>
      {:else}
        {withdrawalConsentText}
      {/if}
    {/if}
  </Typography>
</label>

<style>
  .rcb-checkout-consent {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 32px;
    margin-bottom: 24px;
    cursor: pointer;
  }

  .rcb-checkout-consent-checkbox-target {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 44px;
    height: 44px;
    /* Negative margins collapse the tap target back to the checkbox's 20px
       footprint so the row keeps its original alignment and spacing. */
    margin: -12px;
  }

  .rcb-checkout-consent-first-line {
    align-items: flex-start;
  }

  .rcb-checkout-consent-first-line .rcb-checkout-consent-checkbox-target {
    font: var(--rc-text-bodySmall-mobile);
    /* Center the 44px tap target on the first line of the label. */
    margin-block: calc((1lh - 44px) / 2);
  }

  .rcb-checkout-consent-checkbox {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    margin: 0;
  }

  @container layout-query-container (width >= 768px) {
    .rcb-checkout-consent-first-line .rcb-checkout-consent-checkbox-target {
      font: var(--rc-text-bodySmall-desktop);
      margin-block: calc((1lh - 16px) / 2);
    }

    .rcb-checkout-consent-checkbox-target {
      width: 16px;
      height: 16px;
      margin: 0;
    }

    .rcb-checkout-consent-checkbox {
      width: 16px;
      height: 16px;
    }
  }

  .rcb-checkout-consent :global(a) {
    color: inherit;
    text-decoration: underline;
  }
</style>
