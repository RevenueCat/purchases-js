import { type SetupServer, setupServer } from "msw/node";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { http, HttpResponse } from "msw";
import {
  checkoutStartResponse,
  checkoutCompleteResponse,
  checkoutPrepareResponse,
  customerInfoResponse,
  offeringsArray,
  productsResponse,
  getVirtualCurrenciesResponseWith3Currencies,
  getVirtualCurrenciesResponseWithNoCurrencies,
} from "../test-responses";
import { Backend, PostReceiptInitiationSource } from "../../networking/backend";
import { StatusCodes } from "http-status-codes";
import {
  BackendErrorCode,
  ErrorCode,
  PurchasesError,
} from "../../entities/errors";
import { expectPromiseToError } from "../test-helpers";
import { VERSION } from "../../helpers/constants";
import { Purchases } from "../../main";
import { Logger } from "../../helpers/logger";

let server: SetupServer;
let backend: Backend;

beforeEach(() => {
  server = setupServer();
  server.listen();
  backend = new Backend("test_api_key");
});

afterEach(() => {
  server.close();
});

describe("httpConfig is setup correctly", () => {
  function setCustomerInfoResponse(httpResponse: HttpResponse) {
    server.use(
      http.get(
        "http://localhost:8000/v1/subscribers/someAppUserId",
        () => httpResponse,
      ),
    );
  }

  test("additionalHeaders are included correctly", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    let requestPerformed: Request | undefined;
    server.events.on("request:start", (req) => {
      requestPerformed = req.request;
    });
    backend = new Backend("test_api_key", {
      additionalHeaders: {
        "X-Custom-Header": "customValue",
        "X-Another-Header": "anotherValue",
      },
    });
    await backend.getCustomerInfo("someAppUserId");
    expect(requestPerformed).not.toBeNull();
    expect(requestPerformed?.headers.get("X-Custom-Header")).toEqual(
      "customValue",
    );
    expect(requestPerformed?.headers.get("X-Another-Header")).toEqual(
      "anotherValue",
    );
  });

  test("additionalHeaders don't override existing headers", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    let requestPerformed: Request | undefined;
    server.events.on("request:start", (req) => {
      requestPerformed = req.request;
    });
    backend = new Backend("test_api_key", {
      additionalHeaders: {
        "X-Platform": "overridenValue",
      },
    });
    await backend.getCustomerInfo("someAppUserId");
    expect(requestPerformed).not.toBeNull();
    expect(requestPerformed?.headers.get("X-Platform")).toEqual("web");
  });

  test("expected headers are sent", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    let requestPerformed: Request | undefined;
    server.events.on("request:start", (req) => {
      requestPerformed = req.request;
    });
    backend = new Backend("rcb_api_key");
    await backend.getCustomerInfo("someAppUserId");
    const headers = requestPerformed?.headers;
    expect(headers).not.toBeNull();
    if (!headers) return;
    expect(headers.get("X-Platform")).toEqual("web");
    expect(headers.get("X-Version")).toEqual(VERSION);
    expect(headers.get("X-Platform-Flavor")).toBeNull();
    expect(headers.get("X-Platform-Flavor-Version")).toBeNull();
    expect(headers.get("X-Is-Sandbox")).toEqual("false");
  });

  test.each([
    ["rcb_sb_api_key", "true"],
    ["test_api_key", "true"],
    ["rcb_api_key", "false"],
    ["pdl_valid_key", "false"],
    ["strp_valid_key", "false"],
    ["strp_sb_valid_key", "true"],
  ])("X-Is-Sandbox header for %s is %s", async (apiKey, expected) => {
    setCustomerInfoResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    let requestPerformed: Request | undefined;
    server.events.on("request:start", (req) => {
      requestPerformed = req.request;
    });
    backend = new Backend(apiKey);
    await backend.getCustomerInfo("someAppUserId");
    expect(requestPerformed?.headers.get("X-Is-Sandbox")).toEqual(expected);
  });

  test.each([
    ["strp_sb_valid_key", "false", "true"],
    ["strp_valid_key", "true", "false"],
  ])(
    "X-Is-Sandbox header for %s cannot be overridden with additionalHeaders",
    async (apiKey, overrideValue, expected) => {
      setCustomerInfoResponse(
        HttpResponse.json(customerInfoResponse, { status: 200 }),
      );

      let requestPerformed: Request | undefined;
      server.events.on("request:start", (req) => {
        requestPerformed = req.request;
      });
      backend = new Backend(apiKey, {
        additionalHeaders: {
          "X-Is-Sandbox": overrideValue,
        },
      });
      await backend.getCustomerInfo("someAppUserId");
      expect(requestPerformed?.headers.get("X-Is-Sandbox")).toEqual(expected);
    },
  );

  test("expected platformInfo headers are sent", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    Purchases.setPlatformInfo({
      flavor: "flutter",
      version: "1.2.3",
    });

    let requestPerformed: Request | undefined;
    server.events.on("request:start", (req) => {
      requestPerformed = req.request;
    });
    backend = new Backend("test_api_key");
    await backend.getCustomerInfo("someAppUserId");
    const headers = requestPerformed?.headers;
    expect(headers).not.toBeNull();
    if (!headers) return;
    expect(headers.get("X-Platform-Flavor")).toEqual("flutter");
    expect(headers.get("X-Platform-Flavor-Version")).toEqual("1.2.3");
  });

  describe("platformInfo additionalHeaders", () => {
    async function performRequestWithPlatformAdditionalHeaders(
      additionalHeaders: Record<string, string>,
    ): Promise<Headers | undefined> {
      setCustomerInfoResponse(
        HttpResponse.json(customerInfoResponse, { status: 200 }),
      );
      Purchases.setPlatformInfo({
        flavor: "flutter",
        version: "1.2.3",
        additionalHeaders,
      });

      let requestPerformed: Request | undefined;
      server.events.on("request:start", (req) => {
        requestPerformed = req.request;
      });
      backend = new Backend("test_api_key");
      await backend.getCustomerInfo("someAppUserId");
      return requestPerformed?.headers;
    }

    afterEach(() => {
      Purchases.setPlatformInfo({ flavor: "flutter", version: "1.2.3" });
      vi.restoreAllMocks();
    });

    test("are sent", async () => {
      const headers = await performRequestWithPlatformAdditionalHeaders({
        "X-Flutter-Version": "3.41.0",
        "X-Dart-Version": "3.11.0 (stable)",
      });

      expect(headers?.get("X-Flutter-Version")).toEqual("3.41.0");
      expect(headers?.get("X-Dart-Version")).toEqual("3.11.0 (stable)");
    });

    test("don't override SDK headers regardless of case", async () => {
      const headers = await performRequestWithPlatformAdditionalHeaders({
        "x-platform": "overriddenValue",
        "X-PLATFORM-FLAVOR": "overriddenValue",
        "x-is-sandbox": "false",
      });

      expect(headers?.get("X-Platform")).toEqual("web");
      expect(headers?.get("X-Platform-Flavor")).toEqual("flutter");
      expect(headers?.get("X-Is-Sandbox")).toEqual("true");
    });

    test("ignore invalid headers with a warning", async () => {
      const warnSpy = vi.spyOn(Logger, "warnLog").mockImplementation(() => {});

      const headers = await performRequestWithPlatformAdditionalHeaders({
        "Invalid Name": "value",
        "X-Invalid-Value": "café",
        "X-Valid": "value",
      });

      expect(headers?.get("X-Invalid-Value")).toBeNull();
      expect(headers?.get("X-Valid")).toEqual("value");
      expect(warnSpy).toHaveBeenCalledTimes(2);
      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining("Ignoring additional header 'Invalid Name'"),
      );
      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining("Ignoring additional header 'X-Invalid-Value'"),
      );
    });

    test("ignore headers whose value is not a string", async () => {
      const warnSpy = vi.spyOn(Logger, "warnLog").mockImplementation(() => {});

      const headers = await performRequestWithPlatformAdditionalHeaders({
        "X-Null": null,
        "X-Number": 123,
        "X-Valid": "value",
      } as unknown as Record<string, string>);

      expect(headers?.get("X-Null")).toBeNull();
      expect(headers?.get("X-Number")).toBeNull();
      expect(headers?.get("X-Valid")).toEqual("value");
      expect(warnSpy).toHaveBeenCalledTimes(2);
    });

    test("ignore names repeated with different case with a warning", async () => {
      const warnSpy = vi.spyOn(Logger, "warnLog").mockImplementation(() => {});

      const headers = await performRequestWithPlatformAdditionalHeaders({
        "X-Flutter-Version": "3.41.0",
        "x-flutter-version": "3.42.0",
        "X-Dart-Version": "3.11.0 (stable)",
      });

      expect(headers?.get("X-Flutter-Version")).toBeNull();
      expect(headers?.get("X-Dart-Version")).toEqual("3.11.0 (stable)");
      expect(warnSpy).toHaveBeenCalledTimes(2);
      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining(
          "Ignoring additional header 'X-Flutter-Version'",
        ),
      );
      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining(
          "Ignoring additional header 'x-flutter-version'",
        ),
      );
    });

    test("take precedence over the configured additional headers regardless of case", async () => {
      setCustomerInfoResponse(
        HttpResponse.json(customerInfoResponse, { status: 200 }),
      );
      Purchases.setPlatformInfo({
        flavor: "flutter",
        version: "1.2.3",
        additionalHeaders: {
          "X-Flutter-Version": "3.41.0",
          "X-Dart-Version": "3.11.0",
        },
      });

      let requestPerformed: Request | undefined;
      server.events.on("request:start", (req) => {
        requestPerformed = req.request;
      });
      backend = new Backend("test_api_key", {
        additionalHeaders: {
          "X-Flutter-Version": "overriddenValue",
          "x-dart-version": "overriddenValue",
          "X-Custom": "value",
        },
      });
      await backend.getCustomerInfo("someAppUserId");

      expect(requestPerformed?.headers.get("X-Flutter-Version")).toEqual(
        "3.41.0",
      );
      expect(requestPerformed?.headers.get("X-Dart-Version")).toEqual("3.11.0");
      expect(requestPerformed?.headers.get("X-Custom")).toEqual("value");
    });
  });

  test("uses the Amazon platform header when configured with an Amazon API key", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    let requestPerformed: Request | undefined;
    server.events.on("request:start", (req) => {
      requestPerformed = req.request;
    });
    backend = new Backend("amzn_valid_key");

    await backend.getCustomerInfo("someAppUserId");

    expect(requestPerformed?.headers.get("X-Platform")).toEqual("amazon");
  });

  test("omits the sandbox header when configured with an Amazon API key", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    let requestPerformed: Request | undefined;
    server.events.on("request:start", (req) => {
      requestPerformed = req.request;
    });
    backend = new Backend("amzn_valid_key", {
      additionalHeaders: {
        "X-Is-Sandbox": "false",
      },
    });

    await backend.getCustomerInfo("someAppUserId");

    expect(requestPerformed?.headers.get("X-Is-Sandbox")).toBeNull();
  });
});

describe("getCustomerInfo request", () => {
  function setCustomerInfoResponse(httpResponse: HttpResponse) {
    server.use(
      http.get(
        "http://localhost:8000/v1/subscribers/someAppUserId",
        () => httpResponse,
      ),
    );
  }

  test("can get customer info successfully", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );
    const backendResponse = await backend.getCustomerInfo("someAppUserId");
    expect(backendResponse).toEqual(customerInfoResponse);
  });

  test("throws an error if the backend returns a server error", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );
    await expectPromiseToError(
      backend.getCustomerInfo("someAppUserId"),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getCustomerInfo. Status code: 500. Body: null.",
      ),
    );
  });

  test("throws a known error if the backend returns a request error with correct body", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidAPIKey,
          message: "API key was wrong",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.getCustomerInfo("someAppUserId"),
      new PurchasesError(
        ErrorCode.InvalidCredentialsError,
        "There was a credentials issue. Check the underlying error for more details.",
        "API key was wrong",
      ),
    );
  });

  test("throws a known error mapped to UnexpectedBackendResponseError if the backend returns a rate limit error", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendTooManyRequests,
          message: "Too many requests",
        },
        { status: StatusCodes.TOO_MANY_REQUESTS },
      ),
    );
    await expectPromiseToError(
      backend.getCustomerInfo("someAppUserId"),
      new PurchasesError(
        ErrorCode.UnexpectedBackendResponseError,
        "Received unexpected response from the backend.",
        "Too many requests",
      ),
    );
  });

  test("throws unknown error if the backend returns a request error with unknown error code in body", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(
        {
          code: 1234567890,
          message: "Invalid error message",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    const promise = backend.getCustomerInfo("someAppUserId");
    await expectPromiseToError(
      promise,
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        'Request: getCustomerInfo. Status code: 400. Body: {"code":1234567890,"message":"Invalid error message"}.',
      ),
    );
    await expect(promise).rejects.toMatchObject({
      extra: { statusCode: StatusCodes.BAD_REQUEST },
    });
  });

  test("throws unknown error if the backend returns a request error without error code in body", async () => {
    setCustomerInfoResponse(
      HttpResponse.json(null, { status: StatusCodes.BAD_REQUEST }),
    );
    await expectPromiseToError(
      backend.getCustomerInfo("someAppUserId"),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getCustomerInfo. Status code: 400. Body: null.",
      ),
    );
  });

  test("throws unknown error if the backend returns a request error with a non-JSON body", async () => {
    setCustomerInfoResponse(
      new HttpResponse("<html>Too Many Requests</html>", {
        status: StatusCodes.TOO_MANY_REQUESTS,
        headers: { "Content-Type": "text/html" },
      }),
    );
    const promise = backend.getCustomerInfo("someAppUserId");
    await expectPromiseToError(
      promise,
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getCustomerInfo. Status code: 429. Body: <html>Too Many Requests</html>.",
      ),
    );
    await expect(promise).rejects.toMatchObject({
      extra: { statusCode: StatusCodes.TOO_MANY_REQUESTS },
    });
  });

  test("throws unknown error if the backend returns a request error with an empty body", async () => {
    setCustomerInfoResponse(
      new HttpResponse(null, { status: StatusCodes.NOT_FOUND }),
    );
    await expectPromiseToError(
      backend.getCustomerInfo("someAppUserId"),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getCustomerInfo. Status code: 404. Body: null.",
      ),
    );
  });

  test("throws network error if cannot reach server", async () => {
    setCustomerInfoResponse(HttpResponse.error());
    await expectPromiseToError(
      backend.getCustomerInfo("someAppUserId"),
      new PurchasesError(
        ErrorCode.NetworkError,
        "Error performing request. Please check your network connection and try again.",
        "Failed to fetch",
      ),
    );
  });
});

describe("identify request", () => {
  function setIdentifyResponse(httpResponse: HttpResponse) {
    server.use(
      http.post(
        "http://localhost:8000/v1/subscribers/identify",
        () => httpResponse,
      ),
    );
  }

  test("returns was_created: false when backend returns 200", async () => {
    setIdentifyResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );
    const backendResponse = await backend.identify(
      "oldAppUserId",
      "newAppUserId",
    );
    expect(backendResponse).toEqual({
      ...customerInfoResponse,
      was_created: false,
    });
  });

  test("returns was_created: true when backend returns 201", async () => {
    setIdentifyResponse(
      HttpResponse.json(customerInfoResponse, { status: 201 }),
    );
    const backendResponse = await backend.identify(
      "oldAppUserId",
      "newAppUserId",
    );
    expect(backendResponse).toEqual({
      ...customerInfoResponse,
      was_created: true,
    });
  });

  test("throws an error if the backend returns a server error", async () => {
    setIdentifyResponse(
      HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );
    await expectPromiseToError(
      backend.identify("oldAppUserId", "newAppUserId"),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: identify. Status code: 500. Body: null.",
      ),
    );
  });

  test("throws a known error if the backend returns a request error with correct body", async () => {
    setIdentifyResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidAPIKey,
          message: "API key was wrong",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.identify("oldAppUserId", "newAppUserId"),
      new PurchasesError(
        ErrorCode.InvalidCredentialsError,
        "There was a credentials issue. Check the underlying error for more details.",
        "API key was wrong",
      ),
    );
  });

  test("throws unknown error if the backend returns a request error with unknown error code in body", async () => {
    setIdentifyResponse(
      HttpResponse.json(
        {
          code: 1234567890,
          message: "Invalid error message",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.identify("oldAppUserId", "newAppUserId"),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        'Request: identify. Status code: 400. Body: {"code":1234567890,"message":"Invalid error message"}.',
      ),
    );
  });

  test("throws unknown error if the backend returns a request error without error code in body", async () => {
    setIdentifyResponse(
      HttpResponse.json(null, { status: StatusCodes.BAD_REQUEST }),
    );
    await expectPromiseToError(
      backend.identify("oldAppUserId", "newAppUserId"),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: identify. Status code: 400. Body: null.",
      ),
    );
  });

  test("throws network error if cannot reach server", async () => {
    setIdentifyResponse(HttpResponse.error());
    await expectPromiseToError(
      backend.identify("oldAppUserId", "newAppUserId"),
      new PurchasesError(
        ErrorCode.NetworkError,
        "Error performing request. Please check your network connection and try again.",
        "Failed to fetch",
      ),
    );
  });
});

describe("getOfferings request", () => {
  function setOfferingsResponse(httpResponse: HttpResponse) {
    server.use(
      http.get(
        "http://localhost:8000/v1/subscribers/someAppUserId/offerings",
        () => httpResponse,
      ),
    );
  }

  test("can get offerings successfully", async () => {
    const expectedResponse = {
      current_offering_id: "offering_1",
      offerings: offeringsArray,
    };
    setOfferingsResponse(HttpResponse.json(expectedResponse, { status: 200 }));
    expect(await backend.getOfferings("someAppUserId")).toEqual(
      expectedResponse,
    );
  });

  test("throws an error if the backend returns a server error", async () => {
    setOfferingsResponse(
      HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );
    await expectPromiseToError(
      backend.getOfferings("someAppUserId"),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getOfferings. Status code: 500. Body: null.",
      ),
    );
  });

  test("throws a known error if the backend returns a request error with correct body", async () => {
    setOfferingsResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidAPIKey,
          message: "API key was wrong",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.getOfferings("someAppUserId"),
      new PurchasesError(
        ErrorCode.InvalidCredentialsError,
        "There was a credentials issue. Check the underlying error for more details.",
        "API key was wrong",
      ),
    );
  });

  test("throws network error if cannot reach server", async () => {
    setOfferingsResponse(HttpResponse.error());
    await expectPromiseToError(
      backend.getOfferings("someAppUserId"),
      new PurchasesError(
        ErrorCode.NetworkError,
        "Error performing request. Please check your network connection and try again.",
        "Failed to fetch",
      ),
    );
  });
});

describe("getProducts request", () => {
  test("external keys use the shared RC Billing product endpoint", async () => {
    const externalBackend = new Backend("ext_public_test");
    server.use(
      http.get(
        "http://localhost:8000/rcbilling/v1/subscribers/someAppUserId/products",
        ({ request }) => {
          expect(request.headers.get("authorization")).toBe(
            "Bearer ext_public_test",
          );
          expect(new URL(request.url).searchParams.getAll("id")).toEqual([
            "monthly",
          ]);
          return HttpResponse.json(productsResponse);
        },
      ),
    );
    expect(
      await externalBackend.getProducts("someAppUserId", ["monthly"]),
    ).toEqual(productsResponse);
  });
  function setProductsResponse(
    httpResponse: HttpResponse,
    currency?: string,
    discountCode?: string,
  ) {
    const baseUrl =
      "http://localhost:8000/rcbilling/v1/subscribers/someAppUserId/products";
    server.use(
      http.get(baseUrl, ({ request }) => {
        const url = new URL(request.url);
        const productIds = url.searchParams.getAll("id");
        const urlCurrency = url.searchParams.get("currency");
        const urlDiscountCode = url.searchParams.get("discountCode");
        if (
          productIds.includes("monthly") &&
          productIds.includes("monthly_2") &&
          productIds.length === 2 &&
          (urlCurrency === null || urlCurrency === currency) &&
          (urlDiscountCode === null || urlDiscountCode === discountCode)
        ) {
          return httpResponse;
        }
        throw new Error("Invalid request");
      }),
    );
  }

  test("can get products successfully", async () => {
    setProductsResponse(HttpResponse.json(productsResponse, { status: 200 }));
    expect(
      await backend.getProducts("someAppUserId", ["monthly", "monthly_2"]),
    ).toEqual(productsResponse);
  });

  test("requests each product only once", async () => {
    const requestedProductIds: string[] = [];
    server.use(
      http.get(
        "http://localhost:8000/rcbilling/v1/subscribers/someAppUserId/products",
        ({ request }) => {
          const productIds = new URL(request.url).searchParams.getAll("id");
          requestedProductIds.push(...productIds);
          return HttpResponse.json({
            product_details: productIds.map((identifier) => ({
              ...productsResponse.product_details[0],
              identifier,
            })),
          });
        },
      ),
    );

    const response = await backend.getProducts("someAppUserId", [
      "monthly",
      "monthly_2",
      "monthly",
      "monthly_2",
    ]);

    expect(requestedProductIds).toEqual(["monthly", "monthly_2"]);
    expect(
      response.product_details.map(({ identifier }) => identifier),
    ).toEqual(["monthly", "monthly_2"]);
  });

  test("returns an empty response without a request when there are no product IDs", async () => {
    let requestCount = 0;
    server.events.on("request:start", () => {
      requestCount += 1;
    });

    const response = await backend.getProducts("someAppUserId", []);

    expect(response).toEqual({ product_details: [] });
    expect(requestCount).toBe(0);
  });

  test("handles an empty product details response", async () => {
    setProductsResponse(
      HttpResponse.json({ product_details: [] }, { status: 200 }),
    );

    const response = await backend.getProducts("someAppUserId", [
      "monthly",
      "monthly_2",
    ]);

    expect(response).toEqual({ product_details: [] });
  });

  test("batches large product catalogues into bounded URLs", async () => {
    const productIds = Array.from(
      { length: 250 },
      (_, index) =>
        `product_${index.toString().padStart(4, "0")}_long_identifier`,
    );
    const requestedBatches: string[][] = [];
    const requestedUrlLengths: number[] = [];
    let activeRequests = 0;
    let maximumConcurrentRequests = 0;
    server.use(
      http.get(
        "http://localhost:8000/rcbilling/v1/subscribers/someAppUserId/products",
        async ({ request }) => {
          activeRequests += 1;
          maximumConcurrentRequests = Math.max(
            maximumConcurrentRequests,
            activeRequests,
          );
          await new Promise((resolve) => setTimeout(resolve, 10));

          const url = new URL(request.url);
          const requestedProductIds = url.searchParams.getAll("id");
          requestedBatches.push(requestedProductIds);
          requestedUrlLengths.push(`${url.pathname}${url.search}`.length);
          activeRequests -= 1;
          return HttpResponse.json({
            product_details: requestedProductIds.map((identifier) => ({
              ...productsResponse.product_details[0],
              identifier,
            })),
          });
        },
      ),
    );

    const response = await backend.getProducts("someAppUserId", productIds);

    expect(requestedBatches.length).toBeGreaterThan(1);
    expect(requestedUrlLengths.every((length) => length <= 2000)).toBe(true);
    expect(maximumConcurrentRequests).toBe(1);
    expect(requestedBatches.flat()).toEqual(productIds);
    expect(
      response.product_details.map(({ identifier }) => identifier),
    ).toEqual(productIds);
  });

  test("stops requesting batches when one batch fails", async () => {
    const productIds = Array.from(
      { length: 250 },
      (_, index) =>
        `product_${index.toString().padStart(4, "0")}_long_identifier`,
    );
    let requestCount = 0;
    server.use(
      http.get(
        "http://localhost:8000/rcbilling/v1/subscribers/someAppUserId/products",
        ({ request }) => {
          requestCount += 1;
          if (requestCount === 2) {
            return HttpResponse.json(null, {
              status: StatusCodes.INTERNAL_SERVER_ERROR,
            });
          }

          const requestedProductIds = new URL(request.url).searchParams.getAll(
            "id",
          );
          return HttpResponse.json({
            product_details: requestedProductIds.map((identifier) => ({
              ...productsResponse.product_details[0],
              identifier,
            })),
          });
        },
      ),
    );

    await expectPromiseToError(
      backend.getProducts("someAppUserId", productIds),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getProducts. Status code: 500. Body: null.",
      ),
    );
    expect(requestCount).toBe(2);
  });

  test("passes request with currency successfully", async () => {
    setProductsResponse(
      HttpResponse.json(productsResponse, { status: 200 }),
      "USD",
    );
    expect(
      await backend.getProducts(
        "someAppUserId",
        ["monthly", "monthly_2"],
        "USD",
      ),
    ).toEqual(productsResponse);
  });

  test("passes request with discountCode successfully", async () => {
    setProductsResponse(
      HttpResponse.json(productsResponse, { status: 200 }),
      undefined,
      "SUMMER2024",
    );
    expect(
      await backend.getProducts(
        "someAppUserId",
        ["monthly", "monthly_2"],
        undefined,
        "SUMMER2024",
      ),
    ).toEqual(productsResponse);
  });

  test("passes request with both currency and discountCode successfully", async () => {
    setProductsResponse(
      HttpResponse.json(productsResponse, { status: 200 }),
      "USD",
      "SUMMER2024",
    );
    expect(
      await backend.getProducts(
        "someAppUserId",
        ["monthly", "monthly_2"],
        "USD",
        "SUMMER2024",
      ),
    ).toEqual(productsResponse);
  });

  test("throws an error if the backend returns a server error", async () => {
    setProductsResponse(
      HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );
    await expectPromiseToError(
      backend.getProducts("someAppUserId", ["monthly", "monthly_2"]),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getProducts. Status code: 500. Body: null.",
      ),
    );
  });

  test("throws a known error if the backend returns a request error with correct body", async () => {
    setProductsResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidAPIKey,
          message: "API key was wrong",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.getProducts("someAppUserId", ["monthly", "monthly_2"]),
      new PurchasesError(
        ErrorCode.InvalidCredentialsError,
        "There was a credentials issue. Check the underlying error for more details.",
        "API key was wrong",
      ),
    );
  });

  test("throws network error if cannot reach server", async () => {
    setProductsResponse(HttpResponse.error());
    await expectPromiseToError(
      backend.getProducts("someAppUserId", ["monthly", "monthly_2"]),
      new PurchasesError(
        ErrorCode.NetworkError,
        "Error performing request. Please check your network connection and try again.",
        "Failed to fetch",
      ),
    );
  });
});

describe("postCheckoutPrepare request", () => {
  function setCheckoutPrepareResponse(httpResponse: HttpResponse) {
    server.use(
      http.post(
        "http://localhost:8000/rcbilling/v1/checkout/prepare",
        () => httpResponse,
      ),
    );
  }

  test("can post checkout prepare successfully", async () => {
    setCheckoutPrepareResponse(
      HttpResponse.json(checkoutPrepareResponse, { status: 200 }),
    );

    const backendResponse = await backend.postCheckoutPrepare("monthly", {
      id: "base_option",
      priceId: "test_price_id",
    });
    expect(backendResponse).toEqual(checkoutPrepareResponse);
  });

  test("throws an error if the backend returns a server error", async () => {
    setCheckoutPrepareResponse(
      HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );

    await expectPromiseToError(
      backend.postCheckoutPrepare("monthly", {
        id: "base_option",
        priceId: "test_price_id",
      }),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: postCheckoutPrepare. Status code: 500. Body: null.",
      ),
    );
  });
});

describe("postCheckoutStart request", () => {
  const purchaseMethodAPIMock = vi.fn();

  function setCheckoutStartResponse(httpResponse: HttpResponse) {
    server.use(
      http.post("http://localhost:8000/rcbilling/v1/checkout/start", (req) => {
        purchaseMethodAPIMock(req);
        return httpResponse;
      }),
    );
  }

  afterEach(() => {
    purchaseMethodAPIMock.mockReset();
  });

  test("can post checkout start successfully", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    const result = await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    expect(request.headers.get("Content-Type")).toBe("application/json");
    expect(request.headers.get("Authorization")).toBe("Bearer test_api_key");

    const requestBody = await request.json();
    expect(requestBody).toEqual({
      app_user_id: "someAppUserId",
      product_id: "monthly",
      price_id: "test_price_id",
      presented_offering_identifier: "offering_1",
      trace_id: "test-trace-id",
    });

    expect(result).toEqual(checkoutStartResponse);
  });

  test("sends an encoded discounted purchase option as offer_id", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );
    const discountedPurchaseOptionId = "discnt_test_discount;dc=SAVE50";

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: {
        id: discountedPurchaseOptionId,
        priceId: "test_price_id",
      },
      traceId: "test-trace-id",
    });

    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.offer_id).toBe(discountedPurchaseOptionId);
  });

  test("accepts an email if provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    const result = await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      customerEmail: "testemail@revenuecat.com",
      metadata: { utm_campaign: "test-campaign" },
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    expect(request.headers.get("Content-Type")).toBe("application/json");
    expect(request.headers.get("Authorization")).toBe("Bearer test_api_key");

    const requestBody = await request.json();
    expect(requestBody).toEqual({
      app_user_id: "someAppUserId",
      product_id: "monthly",
      email: "testemail@revenuecat.com",
      price_id: "test_price_id",
      presented_offering_identifier: "offering_1",
      metadata: { utm_campaign: "test-campaign" },
      trace_id: "test-trace-id",
    });

    expect(result).toEqual(checkoutStartResponse);
  });

  test("requests a package-specific Apple Pay purchase when provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      purchaseFlow: "apple_pay",
    });

    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.purchase_flow).toBe("apple_pay");
  });

  test("includes an external purchase token ID when provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      externalPurchaseTokenId: "rcat_external_purchase_token_123",
    });

    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody).toEqual(
      expect.objectContaining({
        external_purchase_token_id: "rcat_external_purchase_token_123",
      }),
    );
  });

  test("includes a partial appearance override when provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      appearanceOverride: {
        color_buttons_primary: "#ffffff",
        color_page_bg: "#101010",
      },
    });

    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.appearance_override).toEqual({
      color_buttons_primary: "#ffffff",
      color_page_bg: "#101010",
    });
  });

  test("handles workflow identifier correctly", async () => {
    const backendWithContext = new Backend("test_api_key", undefined, {
      workflowContext: { workflowIdentifier: "workflow_456" },
    });

    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backendWithContext.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.presented_workflow_id).toBe("workflow_456");
  });

  test("omits workflow identifier from request when not present", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.presented_workflow_id).toBeUndefined();
  });

  test("includes step_id in request when provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      presentedStepId: "test-step-123",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.presented_step_id).toBe("test-step-123");
  });

  test("omits step_id from request when not provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.presented_step_id).toBeUndefined();
  });

  test("includes url_parameters in request when provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      urlParameters: { utm_source: "typedIn", fbp: "metaID" },
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.url_parameters).toEqual({
      utm_source: "typedIn",
      fbp: "metaID",
    });
  });

  test("includes multi-value url_parameters in request when provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      urlParameters: { role: ["admin", "guest"], fbp: "metaID" },
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.url_parameters).toEqual({
      role: ["admin", "guest"],
      fbp: "metaID",
    });
  });

  test("omits url_parameters from request when not provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.url_parameters).toBeUndefined();
  });

  test("omits url_parameters from request when empty", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      urlParameters: {},
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.url_parameters).toBeUndefined();
  });

  test("includes paywall_id in request when provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      paywallId: "test-paywall-123",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.paywall).toEqual({ paywall_id: "test-paywall-123" });
  });

  test("includes paywall_session_id in request when provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      paywallId: "test-paywall-123",
      paywallSessionId: "test-paywall-session-456",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.paywall).toEqual({
      paywall_id: "test-paywall-123",
      paywall_session_id: "test-paywall-session-456",
    });
  });

  test("omits paywall_session_id when paywallId not provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      paywallSessionId: "test-paywall-session-456",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.paywall).toBeUndefined();
  });

  test("omits paywall_id from request when not provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.paywall).toBeUndefined();
  });

  test("includes locale in request when provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
      locale: "es",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.locale).toBe("es");
  });

  test("omits locale from request when not provided", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(checkoutStartResponse, { status: 200 }),
    );

    await backend.postCheckoutStart({
      appUserId: "someAppUserId",
      productId: "monthly",
      presentedOfferingContext: {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      purchaseOption: { id: "base_option", priceId: "test_price_id" },
      traceId: "test-trace-id",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.locale).toBeUndefined();
  });

  test("throws an error if the backend returns a server error", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );
    await expectPromiseToError(
      backend.postCheckoutStart({
        appUserId: "someAppUserId",
        productId: "monthly",
        presentedOfferingContext: {
          offeringIdentifier: "offering_1",
          targetingContext: null,
          placementIdentifier: null,
        },
        purchaseOption: { id: "base_option", priceId: "test_price_id" },
        traceId: "test-trace-id",
        metadata: { utm_campaign: "test-campaign" },
      }),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: postCheckoutStart. Status code: 500. Body: null.",
      ),
    );
  });

  test("throws a known error if the backend returns a request error with correct body", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidAPIKey,
          message: "API key was wrong",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.postCheckoutStart({
        appUserId: "someAppUserId",
        productId: "monthly",
        presentedOfferingContext: {
          offeringIdentifier: "offering_1",
          targetingContext: null,
          placementIdentifier: null,
        },
        purchaseOption: { id: "base_option", priceId: "test_price_id" },
        traceId: "test-trace-id",
        customerEmail: "testemail@revenuecat.com",
        metadata: { utm_campaign: "test-campaign" },
      }),
      new PurchasesError(
        ErrorCode.InvalidCredentialsError,
        "There was a credentials issue. Check the underlying error for more details.",
        "API key was wrong",
      ),
    );
  });

  test("throws a PurchaseInvalidError if the backend returns with a offer not found error", async () => {
    setCheckoutStartResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendOfferNotFound,
          message: "Offer not available",
        },
        { status: StatusCodes.NOT_FOUND },
      ),
    );
    await expectPromiseToError(
      backend.postCheckoutStart({
        appUserId: "someAppUserId",
        productId: "monthly",
        presentedOfferingContext: {
          offeringIdentifier: "offering_1",
          targetingContext: null,
          placementIdentifier: null,
        },
        purchaseOption: { id: "base_option", priceId: "test_price_id" },
        traceId: "test-trace-id",
        customerEmail: "testemail@revenuecat.com",
        metadata: { utm_campaign: "test-campaign" },
      }),
      new PurchasesError(
        ErrorCode.PurchaseInvalidError,
        "One or more of the arguments provided are invalid.",
        "Offer not available",
      ),
    );
  });

  test("throws network error if cannot reach server", async () => {
    setCheckoutStartResponse(HttpResponse.error());
    await expectPromiseToError(
      backend.postCheckoutStart({
        appUserId: "someAppUserId",
        productId: "monthly",
        presentedOfferingContext: {
          offeringIdentifier: "offering_1",
          targetingContext: null,
          placementIdentifier: null,
        },
        purchaseOption: { id: "base_option", priceId: "test_price_id" },
        traceId: "test-trace-id",
        metadata: { utm_campaign: "test-campaign" },
      }),
      new PurchasesError(
        ErrorCode.NetworkError,
        "Error performing request. Please check your network connection and try again.",
        "Failed to fetch",
      ),
    );
  });
});

describe("postCheckoutComplete request", () => {
  const purchaseMethodAPIMock = vi.fn();

  function setCheckoutCompleteResponse(httpResponse: HttpResponse) {
    server.use(
      http.post(
        "http://localhost:8000/rcbilling/v1/checkout/someOperationSessionId/complete",
        (req) => {
          purchaseMethodAPIMock(req);
          return httpResponse;
        },
      ),
    );
  }

  afterEach(() => {
    purchaseMethodAPIMock.mockReset();
  });

  test("can post checkout complete successfully", async () => {
    setCheckoutCompleteResponse(
      HttpResponse.json(checkoutCompleteResponse, { status: 200 }),
    );

    const result = await backend.postCheckoutComplete("someOperationSessionId");

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    expect(request.headers.get("Content-Type")).toBe("application/json");
    expect(request.headers.get("Authorization")).toBe("Bearer test_api_key");

    const requestBody = await request.json();
    expect(requestBody).toEqual({});

    expect(result).toEqual(checkoutCompleteResponse);
  });

  test("accepts an email if provided", async () => {
    setCheckoutCompleteResponse(
      HttpResponse.json(checkoutCompleteResponse, { status: 200 }),
    );

    const result = await backend.postCheckoutComplete(
      "someOperationSessionId",
      { email: "testemail@revenuecat.com" },
    );

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    expect(request.headers.get("Content-Type")).toBe("application/json");
    expect(request.headers.get("Authorization")).toBe("Bearer test_api_key");

    const requestBody = await request.json();
    expect(requestBody).toEqual({
      email: "testemail@revenuecat.com",
    });

    expect(result).toEqual(checkoutCompleteResponse);
  });

  test("includes Apple Pay billing details when provided", async () => {
    setCheckoutCompleteResponse(
      HttpResponse.json(checkoutCompleteResponse, { status: 200 }),
    );

    await backend.postCheckoutComplete("someOperationSessionId", {
      billingName: "Billing Customer",
      billingAddress: {
        countryCode: "US",
        postalCode: "94107",
        state: "CA",
        city: "San Francisco",
        addressLine1: "123 Main Street",
        addressLine2: "Apt 1",
      },
    });

    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody).toEqual({
      billing_name: "Billing Customer",
      billing_address: {
        country_code: "US",
        postal_code: "94107",
        state: "CA",
        city: "San Francisco",
        address_line1: "123 Main Street",
        address_line2: "Apt 1",
      },
    });
  });

  test("includes locale in request when provided", async () => {
    setCheckoutCompleteResponse(
      HttpResponse.json(checkoutCompleteResponse, { status: 200 }),
    );

    await backend.postCheckoutComplete("someOperationSessionId", {
      locale: "es",
    });

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.locale).toBe("es");
  });

  test("omits locale from request when not provided", async () => {
    setCheckoutCompleteResponse(
      HttpResponse.json(checkoutCompleteResponse, { status: 200 }),
    );

    await backend.postCheckoutComplete("someOperationSessionId");

    expect(purchaseMethodAPIMock).toHaveBeenCalledTimes(1);
    const request = purchaseMethodAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.locale).toBeUndefined();
  });

  test("throws an error if the backend returns a server error", async () => {
    setCheckoutCompleteResponse(
      HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );
    await expectPromiseToError(
      backend.postCheckoutComplete("someOperationSessionId"),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: postCheckoutComplete. Status code: 500. Body: null.",
      ),
    );
  });

  test("throws a known error if the backend returns a request error with correct body", async () => {
    setCheckoutCompleteResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidAPIKey,
          message: "API key was wrong",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.postCheckoutComplete("someOperationSessionId"),
      new PurchasesError(
        ErrorCode.InvalidCredentialsError,
        "There was a credentials issue. Check the underlying error for more details.",
        "API key was wrong",
      ),
    );
  });

  test("throws a PurchaseInvalidError if the backend returns with a invalid operation session error", async () => {
    setCheckoutCompleteResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidOperationSession,
          message: "The operation session is invalid.",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.postCheckoutComplete("someOperationSessionId"),
      new PurchasesError(
        ErrorCode.PurchaseInvalidError,
        "One or more of the arguments provided are invalid.",
        "The operation session is invalid.",
      ),
    );
  });

  test("throws a PurchaseInvalidError if the backend returns with a purchase cannot be completed error", async () => {
    setCheckoutCompleteResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendPurchaseCannotBeCompleted,
          message: "The purchase cannot be completed.",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.postCheckoutComplete("someOperationSessionId"),
      new PurchasesError(
        ErrorCode.PurchaseInvalidError,
        "One or more of the arguments provided are invalid.",
        "The purchase cannot be completed.",
      ),
    );
  });

  test("throws a InvalidEmailError if the backend returns with a email is required error", async () => {
    setCheckoutCompleteResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendEmailIsRequired,
          message: "Email is required to complete the purchase.",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.postCheckoutComplete("someOperationSessionId"),
      new PurchasesError(
        ErrorCode.InvalidEmailError,
        "Email is not valid. Please provide a valid email address.",
        "Email is required to complete the purchase.",
      ),
    );
  });

  test("throws network error if cannot reach server", async () => {
    setCheckoutCompleteResponse(HttpResponse.error());
    await expectPromiseToError(
      backend.postCheckoutComplete("someOperationSessionId"),
      new PurchasesError(
        ErrorCode.NetworkError,
        "Error performing request. Please check your network connection and try again.",
        "Failed to fetch",
      ),
    );
  });
});

describe("setAttributes request", () => {
  function setAttributesResponse(httpResponse: HttpResponse) {
    server.use(
      http.post(
        "http://localhost:8000/v1/subscribers/someAppUserId/attributes",
        () => httpResponse,
      ),
    );
  }

  test("can set attributes successfully", async () => {
    setAttributesResponse(HttpResponse.json({}, { status: 200 }));
    await backend.setAttributes("someAppUserId", {
      age: "24",
      custom_group_id: "abc123",
    });
  });

  test("throws an error if the backend returns a server error", async () => {
    setAttributesResponse(
      HttpResponse.json({}, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );
    await expectPromiseToError(
      backend.setAttributes("someAppUserId", { age: "24" }),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: setAttributes. Status code: 500. Body: {}.",
      ),
    );
  });

  test("throws a known error if the backend returns a request error with correct body", async () => {
    setAttributesResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidAPIKey,
          message: "API key was wrong",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.setAttributes("someAppUserId", { age: "24" }),
      new PurchasesError(
        ErrorCode.InvalidCredentialsError,
        "There was a credentials issue. Check the underlying error for more details.",
        "API key was wrong",
      ),
    );
  });

  test("throws a known error if the attributes are invalid", async () => {
    setAttributesResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidSubscriberAttributes,
          message: "Some subscriber attributes keys were unable to be saved.",
          attribute_errors: [{ key_name: "age", message: "Invalid attribute" }],
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );

    await expectPromiseToError(
      backend.setAttributes("someAppUserId", { age: "24" }),
      new PurchasesError(
        ErrorCode.InvalidSubscriberAttributesError,
        "One or more of the attributes sent could not be saved.",
        "Some subscriber attributes keys were unable to be saved.",
      ),
    );
  });

  test("throws network error if cannot reach server", async () => {
    setAttributesResponse(HttpResponse.error());
    await expectPromiseToError(
      backend.setAttributes("someAppUserId", { age: "24" }),
      new PurchasesError(
        ErrorCode.NetworkError,
        "Error performing request. Please check your network connection and try again.",
        "Failed to fetch",
      ),
    );
  });
});

describe("postReceipt request", () => {
  const postReceiptAPIMock = vi.fn();

  function setPostReceiptResponse(httpResponse: HttpResponse) {
    server.use(
      http.post("http://localhost:8000/v1/receipts", (req) => {
        postReceiptAPIMock(req);
        return httpResponse;
      }),
    );
  }

  afterEach(() => {
    postReceiptAPIMock.mockReset();
  });

  test("can post receipt successfully", async () => {
    setPostReceiptResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    const result = await backend.postReceipt(
      "someAppUserId",
      "monthly",
      "EUR",
      "test_fetch_token",
      {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      PostReceiptInitiationSource.RESTORE,
      undefined,
      "amazon_store_user_id",
    );

    expect(postReceiptAPIMock).toHaveBeenCalledTimes(1);
    const request = postReceiptAPIMock.mock.calls[0][0].request;
    expect(request.headers.get("Content-Type")).toBe("application/json");
    expect(request.headers.get("Authorization")).toBe("Bearer test_api_key");

    const requestBody = await request.json();
    expect(requestBody).toEqual({
      fetch_token: "test_fetch_token",
      product_id: "monthly",
      currency: "EUR",
      price: null,
      app_user_id: "someAppUserId",
      presented_offering_identifier: "offering_1",
      presented_placement_identifier: null,
      applied_targeting_rule: null,
      initiation_source: "restore",
      store_user_id: "amazon_store_user_id",
    });

    expect(result).toEqual(customerInfoResponse);
  });

  test("posts a null currency when provided", async () => {
    setPostReceiptResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    await backend.postReceipt(
      "someAppUserId",
      "monthly",
      null,
      "test_fetch_token",
      null,
      PostReceiptInitiationSource.RESTORE,
    );

    const request = postReceiptAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.currency).toBeNull();
  });

  test("posts a price when provided", async () => {
    setPostReceiptResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    await backend.postReceipt(
      "someAppUserId",
      "monthly",
      "USD",
      "test_fetch_token",
      null,
      PostReceiptInitiationSource.PURCHASE,
      undefined,
      undefined,
      undefined,
      4.99,
    );

    const request = postReceiptAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.price).toBe(4.99);
  });

  test("includes targeting context when provided", async () => {
    setPostReceiptResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    const result = await backend.postReceipt(
      "someAppUserId",
      "monthly",
      "EUR",
      "test_fetch_token",
      {
        offeringIdentifier: "offering_1",
        targetingContext: {
          ruleId: "rule_123",
          revision: 5,
        },
        placementIdentifier: "placement_1",
      },
      PostReceiptInitiationSource.PURCHASE,
    );

    expect(postReceiptAPIMock).toHaveBeenCalledTimes(1);
    const request = postReceiptAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody).toEqual({
      fetch_token: "test_fetch_token",
      product_id: "monthly",
      currency: "EUR",
      price: null,
      app_user_id: "someAppUserId",
      presented_offering_identifier: "offering_1",
      presented_placement_identifier: "placement_1",
      applied_targeting_rule: {
        rule_id: "rule_123",
        revision: 5,
      },
      initiation_source: "purchase",
    });

    expect(result).toEqual(customerInfoResponse);
  });

  test("uses null offering context fields when no offering context is provided", async () => {
    setPostReceiptResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    await backend.postReceipt(
      "someAppUserId",
      "monthly",
      "EUR",
      "test_fetch_token",
      null,
      PostReceiptInitiationSource.RESTORE,
    );

    const request = postReceiptAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody).toMatchObject({
      fetch_token: "test_fetch_token",
      product_id: "monthly",
      currency: "EUR",
      app_user_id: "someAppUserId",
      presented_offering_identifier: null,
      presented_placement_identifier: null,
      applied_targeting_rule: null,
      initiation_source: "restore",
    });
    expect(requestBody).not.toHaveProperty("presented_workflow_id");
  });

  test("handles placement identifier correctly", async () => {
    setPostReceiptResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    await backend.postReceipt(
      "someAppUserId",
      "monthly",
      "EUR",
      "test_fetch_token",
      {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: "home_screen",
      },
      PostReceiptInitiationSource.PURCHASE,
    );

    const request = postReceiptAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.presented_placement_identifier).toBe("home_screen");
  });

  test("handles workflow identifier correctly", async () => {
    const backendWithContext = new Backend("test_api_key", undefined, {
      workflowContext: { workflowIdentifier: "workflow_123" },
    });

    setPostReceiptResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    await backendWithContext.postReceipt(
      "someAppUserId",
      "monthly",
      "EUR",
      "test_fetch_token",
      {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      PostReceiptInitiationSource.PURCHASE,
    );

    const request = postReceiptAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.presented_workflow_id).toBe("workflow_123");
  });

  test("omits workflow identifier from postReceipt when not present", async () => {
    setPostReceiptResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    await backend.postReceipt(
      "someAppUserId",
      "monthly",
      "EUR",
      "test_fetch_token",
      {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      PostReceiptInitiationSource.PURCHASE,
    );

    const request = postReceiptAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody.presented_workflow_id).toBeUndefined();
  });

  test("includes step id, metadata and external purchase token when provided", async () => {
    const backendWithContext = new Backend("test_api_key", undefined, {
      workflowContext: { workflowIdentifier: "workflow_123" },
    });

    setPostReceiptResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    await backendWithContext.postReceipt(
      "someAppUserId",
      "monthly",
      "EUR",
      "test_fetch_token",
      {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      PostReceiptInitiationSource.PURCHASE,
      "paywall_123",
      undefined,
      undefined,
      undefined,
      {
        presentedStepId: "step_123",
        metadata: { utm_campaign: "spring_sale", ref: null },
        externalPurchaseTokenId: "ext_token_123",
      },
    );

    const request = postReceiptAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody).toEqual({
      fetch_token: "test_fetch_token",
      product_id: "monthly",
      currency: "EUR",
      app_user_id: "someAppUserId",
      presented_offering_identifier: "offering_1",
      presented_placement_identifier: null,
      presented_workflow_id: "workflow_123",
      presented_step_id: "step_123",
      applied_targeting_rule: null,
      initiation_source: "purchase",
      paywall: { paywall_id: "paywall_123" },
      price: null,
      metadata: { utm_campaign: "spring_sale", ref: null },
      rc_external_purchase_token_id: "ext_token_123",
    });
  });

  test("omits step id, metadata and external purchase token when not provided", async () => {
    setPostReceiptResponse(
      HttpResponse.json(customerInfoResponse, { status: 200 }),
    );

    await backend.postReceipt(
      "someAppUserId",
      "monthly",
      "EUR",
      "test_fetch_token",
      {
        offeringIdentifier: "offering_1",
        targetingContext: null,
        placementIdentifier: null,
      },
      PostReceiptInitiationSource.PURCHASE,
      undefined,
      undefined,
      undefined,
      undefined,
      {
        presentedStepId: undefined,
        metadata: undefined,
        externalPurchaseTokenId: undefined,
      },
    );

    const request = postReceiptAPIMock.mock.calls[0][0].request;
    const requestBody = await request.json();
    expect(requestBody).not.toHaveProperty("presented_step_id");
    expect(requestBody).not.toHaveProperty("metadata");
    expect(requestBody).not.toHaveProperty("rc_external_purchase_token_id");
  });

  test("throws an error if the backend returns a server error", async () => {
    setPostReceiptResponse(
      HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );
    await expectPromiseToError(
      backend.postReceipt(
        "someAppUserId",
        "monthly",
        "EUR",
        "test_fetch_token",
        {
          offeringIdentifier: "offering_1",
          targetingContext: null,
          placementIdentifier: null,
        },
        PostReceiptInitiationSource.RESTORE,
      ),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: postReceipt. Status code: 500. Body: null.",
      ),
    );
  });

  test("throws a known error if the backend returns a request error with correct body", async () => {
    setPostReceiptResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidAPIKey,
          message: "API key was wrong",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.postReceipt(
        "someAppUserId",
        "monthly",
        "EUR",
        "test_fetch_token",
        {
          offeringIdentifier: "offering_1",
          targetingContext: null,
          placementIdentifier: null,
        },
        PostReceiptInitiationSource.RESTORE,
      ),
      new PurchasesError(
        ErrorCode.InvalidCredentialsError,
        "There was a credentials issue. Check the underlying error for more details.",
        "API key was wrong",
      ),
    );
  });

  test("throws network error if cannot reach server", async () => {
    setPostReceiptResponse(HttpResponse.error());
    await expectPromiseToError(
      backend.postReceipt(
        "someAppUserId",
        "monthly",
        "EUR",
        "test_fetch_token",
        {
          offeringIdentifier: "offering_1",
          targetingContext: null,
          placementIdentifier: null,
        },
        PostReceiptInitiationSource.RESTORE,
      ),
      new PurchasesError(
        ErrorCode.NetworkError,
        "Error performing request. Please check your network connection and try again.",
        "Failed to fetch",
      ),
    );
  });

  test("handles invalid receipt error", async () => {
    setPostReceiptResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidReceiptToken,
          message: "Receipt token is invalid",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.postReceipt(
        "someAppUserId",
        "monthly",
        "EUR",
        "invalid_token",
        {
          offeringIdentifier: "offering_1",
          targetingContext: null,
          placementIdentifier: null,
        },
        PostReceiptInitiationSource.RESTORE,
      ),
      new PurchasesError(
        ErrorCode.InvalidReceiptError,
        "The receipt is not valid.",
        "Receipt token is invalid",
      ),
    );
  });
});

describe("getVirtualCurrencies request", () => {
  function setVirtualCurrenciesResponse(httpResponse: HttpResponse) {
    server.use(
      http.get(
        "http://localhost:8000/v1/subscribers/someAppUserId/virtual_currencies",
        () => httpResponse,
      ),
    );
  }

  test("can get virtual currencies successfully when currencies are present", async () => {
    setVirtualCurrenciesResponse(
      HttpResponse.json(getVirtualCurrenciesResponseWith3Currencies, {
        status: 200,
      }),
    );
    const backendResponse = await backend.getVirtualCurrencies("someAppUserId");
    expect(backendResponse).toEqual(
      getVirtualCurrenciesResponseWith3Currencies,
    );
  });

  test("can get virtual currencies successfully when no currencies are present", async () => {
    setVirtualCurrenciesResponse(
      HttpResponse.json(getVirtualCurrenciesResponseWithNoCurrencies, {
        status: 200,
      }),
    );
    const backendResponse = await backend.getVirtualCurrencies("someAppUserId");
    expect(backendResponse).toEqual(
      getVirtualCurrenciesResponseWithNoCurrencies,
    );
  });

  test("throws an error if the backend returns a server error", async () => {
    setVirtualCurrenciesResponse(
      HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );
    await expectPromiseToError(
      backend.getVirtualCurrencies("someAppUserId"),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getVirtualCurrencies. Status code: 500. Body: null.",
      ),
    );
  });

  test("throws a known error if the backend returns a request error with correct body", async () => {
    setVirtualCurrenciesResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidAPIKey,
          message: "API key was wrong",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.getVirtualCurrencies("someAppUserId"),
      new PurchasesError(
        ErrorCode.InvalidCredentialsError,
        "There was a credentials issue. Check the underlying error for more details.",
        "API key was wrong",
      ),
    );
  });

  test("throws unknown error if the backend returns a request error with unknown error code in body", async () => {
    setVirtualCurrenciesResponse(
      HttpResponse.json(
        {
          code: 1234567890,
          message: "Invalid error message",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.getVirtualCurrencies("someAppUserId"),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        'Request: getVirtualCurrencies. Status code: 400. Body: {"code":1234567890,"message":"Invalid error message"}.',
      ),
    );
  });

  test("throws unknown error if the backend returns a request error without error code in body", async () => {
    setVirtualCurrenciesResponse(
      HttpResponse.json(null, { status: StatusCodes.BAD_REQUEST }),
    );
    await expectPromiseToError(
      backend.getVirtualCurrencies("someAppUserId"),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getVirtualCurrencies. Status code: 400. Body: null.",
      ),
    );
  });

  test("throws network error if cannot reach server", async () => {
    setVirtualCurrenciesResponse(HttpResponse.error());
    await expectPromiseToError(
      backend.getVirtualCurrencies("someAppUserId"),
      new PurchasesError(
        ErrorCode.NetworkError,
        "Error performing request. Please check your network connection and try again.",
        "Failed to fetch",
      ),
    );
  });
});

describe("getWorkflows request", () => {
  const APP_USER_ID = "someAppUserId";
  const WORKFLOWS_LIST_URL = `http://localhost:8000/v1/subscribers/${APP_USER_ID}/workflows`;

  const workflowsListResponse = {
    workflows: [
      {
        id: "wf_aaa111",
        display_name: "Onboarding Workflow",
        offering_id: "offering_default",
        prefetch: true,
      },
      {
        id: "wf_bbb222",
        display_name: "Upsell Workflow",
        offering_id: null,
        prefetch: true,
      },
    ],
    ui_config: {
      app: { colors: {}, fonts: {} },
      localizations: {},
      variable_config: {},
    },
  };

  function setWorkflowsListResponse(httpResponse: HttpResponse) {
    server.use(http.get(WORKFLOWS_LIST_URL, () => httpResponse));
  }

  test("returns workflows list successfully", async () => {
    setWorkflowsListResponse(
      HttpResponse.json(workflowsListResponse, { status: 200 }),
    );
    const result = await backend.getWorkflows(APP_USER_ID);
    expect(result).toEqual(workflowsListResponse);
  });

  test("requests paywall and general workflows", async () => {
    let requestedTypes: string[] = [];
    server.use(
      http.get(WORKFLOWS_LIST_URL, ({ request }) => {
        requestedTypes = new URL(request.url).searchParams.getAll("type");
        return HttpResponse.json(workflowsListResponse, { status: 200 });
      }),
    );
    await backend.getWorkflows(APP_USER_ID);
    expect(requestedTypes).toEqual(["paywall", "general-only"]);
  });

  test("encodes app user ID in the URL", async () => {
    const specialUserId = "user with spaces";
    server.use(
      http.get(
        `http://localhost:8000/v1/subscribers/${encodeURIComponent(specialUserId)}/workflows`,
        () => HttpResponse.json(workflowsListResponse, { status: 200 }),
      ),
    );
    const result = await backend.getWorkflows(specialUserId);
    expect(result).toEqual(workflowsListResponse);
  });

  test("throws an error if the backend returns a server error", async () => {
    setWorkflowsListResponse(
      HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );
    await expectPromiseToError(
      backend.getWorkflows(APP_USER_ID),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getWorkflows. Status code: 500. Body: null.",
      ),
    );
  });

  test("throws a known error if the backend returns invalid API key error", async () => {
    setWorkflowsListResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidAPIKey,
          message: "API key was wrong",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.getWorkflows(APP_USER_ID),
      new PurchasesError(
        ErrorCode.InvalidCredentialsError,
        "There was a credentials issue. Check the underlying error for more details.",
        "API key was wrong",
      ),
    );
  });

  test("throws unknown error if the backend returns a request error with unknown error code in body", async () => {
    setWorkflowsListResponse(
      HttpResponse.json(
        { code: 1234567890, message: "Invalid error message" },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.getWorkflows(APP_USER_ID),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        'Request: getWorkflows. Status code: 400. Body: {"code":1234567890,"message":"Invalid error message"}.',
      ),
    );
  });

  test("throws unknown error if the backend returns a request error without error code in body", async () => {
    setWorkflowsListResponse(
      HttpResponse.json(null, { status: StatusCodes.BAD_REQUEST }),
    );
    await expectPromiseToError(
      backend.getWorkflows(APP_USER_ID),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getWorkflows. Status code: 400. Body: null.",
      ),
    );
  });

  test("throws network error if cannot reach server", async () => {
    setWorkflowsListResponse(HttpResponse.error());
    await expectPromiseToError(
      backend.getWorkflows(APP_USER_ID),
      new PurchasesError(
        ErrorCode.NetworkError,
        "Error performing request. Please check your network connection and try again.",
        "Failed to fetch",
      ),
    );
  });
});

describe("getWorkflowById request", () => {
  const APP_USER_ID = "someAppUserId";
  const WORKFLOW_ID = "wf_aaa111";
  const WORKFLOW_BY_ID_URL = `http://localhost:8000/v1/subscribers/${APP_USER_ID}/workflows/${WORKFLOW_ID}`;

  const workflowDataResponse = {
    id: WORKFLOW_ID,
    display_name: "Onboarding Workflow",
    initial_step_id: "step_1",
    steps: {
      step_1: {
        id: "step_1",
        screen_id: "screen_welcome",
        type: "screen",
        param_values: {},
        trigger_actions: {},
        triggers: {},
        outputs: {},
        metadata: null,
      },
    },
    screens: {
      screen_welcome: {
        name: "Welcome",
        template_name: "template_a",
        revision: 1,
        asset_base_url: "https://assets.example.com",
        components_config: {},
        components_localizations: {},
        default_locale: "en",
        config: {},
        offering_id: "off_abc",
        offering_identifier: "default",
        automatically_scale_font_size: null,
        exit_offers: {},
      },
    },
    ui_config: {},
    content_max_width: null,
    metadata: null,
  };

  function setWorkflowByIdResponse(httpResponse: HttpResponse) {
    server.use(http.get(WORKFLOW_BY_ID_URL, () => httpResponse));
  }

  test("returns workflow data for inline response", async () => {
    setWorkflowByIdResponse(
      HttpResponse.json(
        { action: "inline", data: workflowDataResponse },
        { status: 200 },
      ),
    );
    const result = await backend.getWorkflowById(APP_USER_ID, WORKFLOW_ID);
    expect(result).toEqual(workflowDataResponse);
  });

  test("returns workflow data when response has no action field (direct inline)", async () => {
    setWorkflowByIdResponse(
      HttpResponse.json(workflowDataResponse, { status: 200 }),
    );
    const result = await backend.getWorkflowById(APP_USER_ID, WORKFLOW_ID);
    expect(result).toEqual(workflowDataResponse);
  });

  test("fetches from CDN when use_cdn action is returned", async () => {
    const cdnUrl = "https://cdn.example.com/workflow-abc.json";
    setWorkflowByIdResponse(
      HttpResponse.json({ action: "use_cdn", url: cdnUrl }, { status: 200 }),
    );
    server.use(
      http.get(cdnUrl, () =>
        HttpResponse.json(workflowDataResponse, { status: 200 }),
      ),
    );
    const result = await backend.getWorkflowById(APP_USER_ID, WORKFLOW_ID);
    expect(result).toEqual(workflowDataResponse);
  });

  test("throws an error when CDN fetch fails", async () => {
    const cdnUrl = "https://cdn.example.com/workflow-abc.json";
    setWorkflowByIdResponse(
      HttpResponse.json({ action: "use_cdn", url: cdnUrl }, { status: 200 }),
    );
    server.use(
      http.get(cdnUrl, () =>
        HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
      ),
    );
    await expect(
      backend.getWorkflowById(APP_USER_ID, WORKFLOW_ID),
    ).rejects.toThrow("Failed to fetch workflow from CDN");
  });

  test("encodes app user ID and workflow ID in the URL", async () => {
    const specialUserId = "user/with/slashes";
    const specialWorkflowId = "wf_special+id";
    server.use(
      http.get(
        `http://localhost:8000/v1/subscribers/${encodeURIComponent(specialUserId)}/workflows/${encodeURIComponent(specialWorkflowId)}`,
        () => HttpResponse.json(workflowDataResponse, { status: 200 }),
      ),
    );
    const result = await backend.getWorkflowById(
      specialUserId,
      specialWorkflowId,
    );
    expect(result).toEqual(workflowDataResponse);
  });

  test("throws an error if the backend returns a server error", async () => {
    setWorkflowByIdResponse(
      HttpResponse.json(null, { status: StatusCodes.INTERNAL_SERVER_ERROR }),
    );
    await expectPromiseToError(
      backend.getWorkflowById(APP_USER_ID, WORKFLOW_ID),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getWorkflowData. Status code: 500. Body: null.",
      ),
    );
  });

  test("throws a known error if the backend returns invalid API key error", async () => {
    setWorkflowByIdResponse(
      HttpResponse.json(
        {
          code: BackendErrorCode.BackendInvalidAPIKey,
          message: "API key was wrong",
        },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.getWorkflowById(APP_USER_ID, WORKFLOW_ID),
      new PurchasesError(
        ErrorCode.InvalidCredentialsError,
        "There was a credentials issue. Check the underlying error for more details.",
        "API key was wrong",
      ),
    );
  });

  test("throws unknown error if the backend returns a request error with unknown error code in body", async () => {
    setWorkflowByIdResponse(
      HttpResponse.json(
        { code: 1234567890, message: "Invalid error message" },
        { status: StatusCodes.BAD_REQUEST },
      ),
    );
    await expectPromiseToError(
      backend.getWorkflowById(APP_USER_ID, WORKFLOW_ID),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        'Request: getWorkflowData. Status code: 400. Body: {"code":1234567890,"message":"Invalid error message"}.',
      ),
    );
  });

  test("throws unknown error if the backend returns a request error without error code in body", async () => {
    setWorkflowByIdResponse(
      HttpResponse.json(null, { status: StatusCodes.BAD_REQUEST }),
    );
    await expectPromiseToError(
      backend.getWorkflowById(APP_USER_ID, WORKFLOW_ID),
      new PurchasesError(
        ErrorCode.UnknownBackendError,
        "Unknown backend error.",
        "Request: getWorkflowData. Status code: 400. Body: null.",
      ),
    );
  });

  test("throws network error if cannot reach server", async () => {
    setWorkflowByIdResponse(HttpResponse.error());
    await expectPromiseToError(
      backend.getWorkflowById(APP_USER_ID, WORKFLOW_ID),
      new PurchasesError(
        ErrorCode.NetworkError,
        "Error performing request. Please check your network connection and try again.",
        "Failed to fetch",
      ),
    );
  });

  describe("with glass_effect stacks", () => {
    // Liquid Glass is iOS-only. Web must accept a workflow whose screens have
    // glass_effect stacks and pass it on unchanged; purchases-ui-js draws the
    // stacks without it.
    const cardStack = {
      type: "stack",
      id: "card",
      name: "Card",
      components: [],
      background_color: { light: { type: "alias", value: "primary" } },
      border: {
        color: { light: { type: "alias", value: "secondary" } },
        width: 2,
      },
      shadow: {
        color: { light: { type: "alias", value: "tertiary" } },
        radius: 8,
        x: 1,
        y: 2,
      },
      glass_effect: {
        style: "regular",
        tint: {
          light: { type: "hex", value: "#FF000080" },
          dark: { type: "alias", value: "primary" },
        },
      },
      overrides: [
        {
          conditions: [{ type: "selected" }],
          properties: {
            border: {
              color: { light: { type: "alias", value: "primary" } },
              width: 4,
            },
            glass_effect: { style: "clear", tint: null },
          },
        },
      ],
    };
    const glassWorkflowResponse = {
      ...workflowDataResponse,
      screens: {
        screen_welcome: {
          ...workflowDataResponse.screens.screen_welcome,
          components_config: {
            base: {
              stack: {
                type: "stack",
                id: "root",
                components: [cardStack],
                glass_effect: { style: "clear" },
              },
            },
          },
        },
      },
    };

    test("returns an inline workflow unchanged", async () => {
      setWorkflowByIdResponse(
        HttpResponse.json({ action: "inline", data: glassWorkflowResponse }),
      );

      const result = await backend.getWorkflowById(APP_USER_ID, WORKFLOW_ID);

      expect(result).toStrictEqual(glassWorkflowResponse);
    });

    test("returns a CDN workflow unchanged", async () => {
      const cdnUrl = "https://cdn.example.com/workflow-glass.json";
      setWorkflowByIdResponse(
        HttpResponse.json({ action: "use_cdn", url: cdnUrl }),
      );
      server.use(
        http.get(cdnUrl, () => HttpResponse.json(glassWorkflowResponse)),
      );

      const result = await backend.getWorkflowById(APP_USER_ID, WORKFLOW_ID);

      expect(result).toStrictEqual(glassWorkflowResponse);
    });
  });
});
