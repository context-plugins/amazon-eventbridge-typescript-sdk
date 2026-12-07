import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEventBridgeEventsApiSchema,
  type XAmzTargetAmazonEventBridgeEventsApi,
} from "../models/xamz-target-amazon-event-bridge-events-api.js";
import type { Servers } from "../servers.js";

export class Events {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Put Events
   *
   * @remarks
   * Sends custom events to Amazon EventBridge so that they can be matched to rules. You can batch
   * multiple event entries into one request for efficiency. However, the total entry size must be
   * less than 1MB. You can calculate the entry size before you send the events. For more
   * information, see Calculating PutEvents event entry size in the Amazon EventBridge User Guide .
   * PutEvents accepts the data in JSON format. For the JSON number (integer) data type, the
   * constraints are: a minimum value of -9,223,372,036,854,775,808 and a maximum value of
   * 9,223,372,036,854,775,807. PutEvents will only process nested JSON up to 1000 levels deep.
   *
   * @returns Success
   *
   * @throws {@link Events.PutEventsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putEvents(
    request: Events.PutEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Events.PutEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEventBridgeEventsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Events.PutEventsError,
      },
      options,
    );
  }
}

export namespace Events {
  export type PutEventsRequestParams = {
    xAmzTarget: XAmzTargetAmazonEventBridgeEventsApi;
  };

  export class PutEventsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutEventsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
