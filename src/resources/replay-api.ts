import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEventBridgeReplayApiSchema,
  type XAmzTargetAmazonEventBridgeReplayApi,
} from "../models/xamz-target-amazon-event-bridge-replay-api.js";
import {
  xAmzTargetDescribeReplaySchema,
  type XAmzTargetDescribeReplay,
} from "../models/xamz-target-describe-replay.js";
import {
  xAmzTargetListReplaysSchema,
  type XAmzTargetListReplays,
} from "../models/xamz-target-list-replays.js";
import {
  xAmzTargetStartReplaySchema,
  type XAmzTargetStartReplay,
} from "../models/xamz-target-start-replay.js";
import type { Servers } from "../servers.js";

export class ReplayApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Replay
   *
   * @remarks
   * Cancels the specified replay.
   *
   * @returns Success
   *
   * @throws {@link ReplayApi.CancelReplayError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelReplay(
    request: ReplayApi.CancelReplayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplayApi.CancelReplayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelReplay"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEventBridgeReplayApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplayApi.CancelReplayError,
      },
      options,
    );
  }

  /**
   * Describe Replay
   *
   * @remarks
   * Retrieves details about a replay. Use DescribeReplay to determine the progress of a running
   * replay. A replay processes events to replay based on the time in the event, and replays them
   * using 1 minute intervals. If you use StartReplay and specify an EventStartTime and an
   * EventEndTime that covers a 20 minute time range, the events are replayed from the first minute
   * of that 20 minute range first. Then the events from the second minute are replayed. You can use
   * DescribeReplay to determine the progress of a replay. The value returned for
   * EventLastReplayedTime indicates the time within the specified time range associated with the
   * last event replayed.
   *
   * @returns Success
   *
   * @throws {@link ReplayApi.DescribeReplayError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeReplay(
    request: ReplayApi.DescribeReplayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplayApi.DescribeReplayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplay"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeReplaySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplayApi.DescribeReplayError,
      },
      options,
    );
  }

  /**
   * List Replays
   *
   * @remarks
   * Lists your replays. You can either list all the replays or you can provide a prefix to match to
   * the replay names. Filter parameters are exclusive.
   *
   * @returns Success
   *
   * @throws {@link ReplayApi.ListReplaysError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReplays(
    request: ReplayApi.ListReplaysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplayApi.ListReplaysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListReplays"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListReplaysSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplayApi.ListReplaysError,
      },
      options,
    );
  }

  /**
   * Start Replay
   *
   * @remarks
   * Starts the specified replay. Events are not necessarily replayed in the exact same order that
   * they were added to the archive. A replay processes events to replay based on the time in the
   * event, and replays them using 1 minute intervals. If you specify an EventStartTime and an
   * EventEndTime that covers a 20 minute time range, the events are replayed from the first minute
   * of that 20 minute range first. Then the events from the second minute are replayed. You can use
   * DescribeReplay to determine the progress of a replay. The value returned for
   * EventLastReplayedTime indicates the time within the specified time range associated with the
   * last event replayed.
   *
   * @returns Success
   *
   * @throws {@link ReplayApi.StartReplayError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startReplay(
    request: ReplayApi.StartReplayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplayApi.StartReplayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartReplay"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartReplaySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplayApi.StartReplayError,
      },
      options,
    );
  }
}

export namespace ReplayApi {
  export type CancelReplayRequestParams = {
    xAmzTarget: XAmzTargetAmazonEventBridgeReplayApi;
  };

  export class CancelReplayError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelReplayError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplayRequestParams = {
    xAmzTarget: XAmzTargetDescribeReplay;
  };

  export class DescribeReplayError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplayError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListReplaysRequestParams = {
    xAmzTarget: XAmzTargetListReplays;
  };

  export class ListReplaysError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListReplaysError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartReplayRequestParams = {
    xAmzTarget: XAmzTargetStartReplay;
  };

  export class StartReplayError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartReplayError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
