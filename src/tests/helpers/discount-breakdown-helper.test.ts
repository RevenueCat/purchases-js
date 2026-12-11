import { describe, expect, test } from "vitest";
import { PeriodUnit } from "../../helpers/duration-helper";
import { resolveDiscountBreakdown } from "../../helpers/discount-breakdown-helper";
import type { DiscountPhase } from "../../entities/offerings";
import type { PriceBreakdown } from "../../ui/ui-types";
import { Translator } from "../../ui/localization/translator";

const translator = new Translator();
const fallback = "Discount";

const baseBreakdown: PriceBreakdown = {
  currency: "USD",
  totalAmountInMicros: 8_900_000,
  totalExcludingTaxInMicros: 8_900_000,
  taxCalculationStatus: "disabled",
  taxAmountInMicros: 0,
  taxBreakdown: null,
};

const purchaseOptionDiscount: DiscountPhase = {
  durationMode: "one_time",
  timeWindow: null,
  name: "One-time Discount to $1",
  periodDuration: "P1M",
  period: { number: 1, unit: PeriodUnit.Month },
  cycleCount: 1,
  discountType: "percentage",
  percentage: 20,
  fixedAmount: null,
  price: {
    amount: 1,
    amountMicros: 1_000_000,
    currency: "USD",
    formattedPrice: "$1.00",
  },
};

describe("resolveDiscountBreakdown", () => {
  test("returns purchaseOptionDiscount amount and label", () => {
    const result = resolveDiscountBreakdown({
      priceBreakdown: baseBreakdown,
      purchaseOptionDiscount,
      fullPriceMicros: 9_900_000,
      basePeriod: { number: 1, unit: PeriodUnit.Month },
      translator,
      fallbackDiscountName: fallback,
    });

    expect(result).toEqual({
      discountAmountInMicros: 8_900_000,
      displayName: "One-time Discount to $1",
      suffix: "20% off",
      label: "One-time Discount to $1 (20% off)",
    });
  });

  test("returns promoCodeDiscount when purchase option has no discount", () => {
    const result = resolveDiscountBreakdown({
      priceBreakdown: {
        ...baseBreakdown,
        appliedDiscounts: [
          {
            identifier: "save10",
            displayName: "SAVE10",
            discountedAmountInMicros: 1_000_000,
            percentage: 10,
            discountCode: "SAVE10",
          },
        ],
      },
      purchaseOptionDiscount: null,
      fullPriceMicros: 9_900_000,
      basePeriod: { number: 1, unit: PeriodUnit.Month },
      translator,
      fallbackDiscountName: fallback,
    });

    expect(result).toEqual({
      discountAmountInMicros: 1_000_000,
      displayName: "SAVE10",
      suffix: "10% off",
      label: "SAVE10 (10% off)",
    });
  });

  test("prefers promoCodeDiscount over purchaseOptionDiscount", () => {
    const result = resolveDiscountBreakdown({
      priceBreakdown: {
        ...baseBreakdown,
        appliedDiscounts: [
          {
            identifier: "save10",
            displayName: "SAVE10",
            discountedAmountInMicros: 1_000_000,
            percentage: 10,
            discountCode: "SAVE10",
          },
        ],
      },
      purchaseOptionDiscount,
      fullPriceMicros: 9_900_000,
      basePeriod: { number: 1, unit: PeriodUnit.Month },
      translator,
      fallbackDiscountName: fallback,
    });

    expect(result?.discountAmountInMicros).toBe(1_000_000);
    expect(result?.displayName).toBe("SAVE10");
    expect(result?.label).toBe("SAVE10 (10% off)");
  });

  test("returns time_window suffix for purchaseOptionDiscount", () => {
    const result = resolveDiscountBreakdown({
      priceBreakdown: baseBreakdown,
      purchaseOptionDiscount: {
        ...purchaseOptionDiscount,
        durationMode: "time_window",
        timeWindow: "P3M",
        name: "Holiday Sale $7.99",
        percentage: 20,
        price: {
          amount: 7.99,
          amountMicros: 7_990_000,
          currency: "USD",
          formattedPrice: "$7.99",
        },
      },
      fullPriceMicros: 9_900_000,
      basePeriod: { number: 1, unit: PeriodUnit.Month },
      translator,
      fallbackDiscountName: fallback,
    });

    expect(result?.suffix).toBe("20% off for 3 months");
    expect(result?.label).toBe("Holiday Sale $7.99 (20% off for 3 months)");
  });

  test("returns time_window suffix for promoCodeDiscount", () => {
    const result = resolveDiscountBreakdown({
      priceBreakdown: {
        ...baseBreakdown,
        appliedDiscounts: [
          {
            identifier: "holiday",
            displayName: "Holiday Sale",
            discountedAmountInMicros: 1_000_000,
            percentage: 10,
            discountCode: "HOLIDAY",
            durationMode: "time_window",
            timeWindow: "P3M",
          },
        ],
      },
      purchaseOptionDiscount: null,
      fullPriceMicros: 9_900_000,
      basePeriod: { number: 1, unit: PeriodUnit.Month },
      translator,
      fallbackDiscountName: fallback,
    });

    expect(result?.suffix).toBe("10% off for 3 months");
    expect(result?.label).toBe("Holiday Sale (10% off for 3 months)");
  });

  describe("fixed-amount discounts", () => {
    const fixedAmountDiscount: DiscountPhase = {
      ...purchaseOptionDiscount,
      name: "Spring Sale",
      discountType: "fixed_amount",
      percentage: null,
      fixedAmount: {
        amount: 2,
        amountMicros: 2_000_000,
        currency: "USD",
        formattedPrice: "$2.00",
      },
      price: {
        amount: 7.9,
        amountMicros: 7_900_000,
        currency: "USD",
        formattedPrice: "$7.90",
      },
    };

    test("omits the suffix for purchaseOptionDiscount", () => {
      const result = resolveDiscountBreakdown({
        priceBreakdown: baseBreakdown,
        purchaseOptionDiscount: fixedAmountDiscount,
        fullPriceMicros: 9_900_000,
        basePeriod: { number: 1, unit: PeriodUnit.Month },
        translator,
        fallbackDiscountName: fallback,
      });

      expect(result).toEqual({
        discountAmountInMicros: 2_000_000,
        displayName: "Spring Sale",
        suffix: null,
        label: "Spring Sale",
      });
    });

    test("returns amount and duration for a time_window purchaseOptionDiscount", () => {
      const result = resolveDiscountBreakdown({
        priceBreakdown: baseBreakdown,
        purchaseOptionDiscount: {
          ...fixedAmountDiscount,
          durationMode: "time_window",
          timeWindow: "P3M",
        },
        fullPriceMicros: 9_900_000,
        basePeriod: { number: 1, unit: PeriodUnit.Month },
        translator,
        fallbackDiscountName: fallback,
      });

      expect(result?.suffix).toBe("$2.00 off for 3 months");
      expect(result?.label).toBe("Spring Sale ($2.00 off for 3 months)");
    });

    test("omits the suffix when the time_window is a single billing period", () => {
      const result = resolveDiscountBreakdown({
        priceBreakdown: baseBreakdown,
        purchaseOptionDiscount: {
          ...fixedAmountDiscount,
          durationMode: "time_window",
          timeWindow: "P1M",
        },
        fullPriceMicros: 9_900_000,
        basePeriod: { number: 1, unit: PeriodUnit.Month },
        translator,
        fallbackDiscountName: fallback,
      });

      expect(result?.suffix).toBeNull();
      expect(result?.label).toBe("Spring Sale");
    });

    test("omits the suffix for promoCodeDiscount", () => {
      const result = resolveDiscountBreakdown({
        priceBreakdown: {
          ...baseBreakdown,
          appliedDiscounts: [
            {
              identifier: "spring",
              displayName: "Spring Sale",
              discountedAmountInMicros: 2_000_000,
              percentage: null,
              discountCode: "SPRING",
            },
          ],
        },
        purchaseOptionDiscount: null,
        fullPriceMicros: 9_900_000,
        basePeriod: { number: 1, unit: PeriodUnit.Month },
        translator,
        fallbackDiscountName: fallback,
      });

      expect(result).toEqual({
        discountAmountInMicros: 2_000_000,
        displayName: "Spring Sale",
        suffix: null,
        label: "Spring Sale",
      });
    });

    test("returns amount and duration for a time_window promoCodeDiscount", () => {
      const result = resolveDiscountBreakdown({
        priceBreakdown: {
          ...baseBreakdown,
          appliedDiscounts: [
            {
              identifier: "spring",
              displayName: "Spring Sale",
              discountedAmountInMicros: 2_000_000,
              percentage: null,
              discountCode: "SPRING",
              durationMode: "time_window",
              timeWindow: "P3M",
            },
          ],
        },
        purchaseOptionDiscount: null,
        fullPriceMicros: 9_900_000,
        basePeriod: { number: 1, unit: PeriodUnit.Month },
        translator,
        fallbackDiscountName: fallback,
      });

      expect(result?.suffix).toBe("$2.00 off for 3 months");
      expect(result?.label).toBe("Spring Sale ($2.00 off for 3 months)");
    });
  });

  test("returns null when there is no discount", () => {
    expect(
      resolveDiscountBreakdown({
        priceBreakdown: baseBreakdown,
        purchaseOptionDiscount: null,
        fullPriceMicros: 9_900_000,
        basePeriod: null,
        translator,
        fallbackDiscountName: fallback,
      }),
    ).toBeNull();
  });
});
