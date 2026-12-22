import { ErrorCode, PurchasesError } from "../entities/errors";
import { SDK_HEADERS } from "../networking/http-client";
import { Logger } from "./logger";
import {
  isAmazonApiKey,
  isExternalApiKey,
  isPaddleApiKey,
  isSimulatedStoreApiKey,
  isStripeApiKey,
  isWebBillingApiKey,
} from "./api-key-helper";

export function validateApiKey(apiKey: string) {
  const isValidApiKey =
    isExternalApiKey(apiKey) ||
    isWebBillingApiKey(apiKey) ||
    isSimulatedStoreApiKey(apiKey) ||
    isPaddleApiKey(apiKey) ||
    isStripeApiKey(apiKey) ||
    isAmazonApiKey(apiKey);

  if (!isValidApiKey) {
    throw new PurchasesError(
      ErrorCode.InvalidCredentialsError,
      "Invalid API key. Use a valid API key obtained from the RevenueCat Dashboard.",
    );
  }
}

export function validateAppUserId(appUserId: string) {
  const invalidAppUserIds = new Set([
    "no_user",
    "null",
    "none",
    "nil",
    "(null)",
    "NaN",
    "\\x00",
    "",
    "unidentified",
    "undefined",
    "unknown",
  ]);

  if (
    !appUserId ||
    invalidAppUserIds.has(appUserId) ||
    appUserId.includes("/")
  ) {
    throw new PurchasesError(
      ErrorCode.InvalidAppUserIdError,
      'Provided user id: "' +
        (appUserId ?? "[Not provided]") +
        '" is not valid. See https://www.revenuecat.com/docs/customers/user-ids#tips-for-setting-app-user-ids for more information.',
    );
  }
}

export function validateProxyUrl(proxyUrl?: string) {
  if (proxyUrl?.endsWith("/")) {
    throw new PurchasesError(
      ErrorCode.ConfigurationError,
      "Invalid proxy URL. The proxy URL should not end with a trailing slash.",
    );
  }
}

export function validateAdditionalHeaders(
  additionalHeaders?: Record<string, string>,
) {
  if (additionalHeaders) {
    for (const header in additionalHeaders) {
      if (SDK_HEADERS.has(header)) {
        throw new PurchasesError(
          ErrorCode.ConfigurationError,
          `Invalid additional headers. Some headers are reserved for internal use.`,
        );
      }
    }
  }
}

const HTTP_TOKEN_REGEX = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
const HTTP_HEADER_VALUE_REGEX = /^[\t\x20-\x7E]*$/;

export function validPlatformAdditionalHeaders(
  additionalHeaders: Record<string, string>,
): Record<string, string> {
  const sdkHeaders = new Set(
    [...SDK_HEADERS].map((header) => header.toLowerCase()),
  );
  const validHeaders = Object.entries(additionalHeaders).filter(
    ([name, value]) => {
      const isValid =
        typeof value === "string" &&
        HTTP_TOKEN_REGEX.test(name) &&
        HTTP_HEADER_VALUE_REGEX.test(value);
      if (!isValid) {
        Logger.warnLog(
          `Ignoring additional header '${name}'. Its name must be an HTTP token, and its value can only contain visible ASCII characters, spaces and tabs.`,
        );
      }
      return isValid;
    },
  );
  const nameCounts = new Map<string, number>();
  for (const [name] of validHeaders) {
    const lowercasedName = name.toLowerCase();
    nameCounts.set(lowercasedName, (nameCounts.get(lowercasedName) ?? 0) + 1);
  }
  const headers: Record<string, string> = {};
  for (const [name, value] of validHeaders) {
    const lowercasedName = name.toLowerCase();
    if (nameCounts.get(lowercasedName) !== 1) {
      Logger.warnLog(
        `Ignoring additional header '${name}'. Another additional header has the same name with different letter case.`,
      );
    } else if (!sdkHeaders.has(lowercasedName)) {
      headers[name] = value;
    }
  }
  return headers;
}
