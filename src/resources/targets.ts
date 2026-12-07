import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEventBridgeTargetsApiSchema,
  type XAmzTargetAmazonEventBridgeTargetsApi,
} from "../models/xamz-target-amazon-event-bridge-targets-api.js";
import { xAmzTargetPutTargetsSchema, type XAmzTargetPutTargets } from "../models/xamz-target-put-targets.js";
import {
  xAmzTargetRemoveTargetsSchema,
  type XAmzTargetRemoveTargets,
} from "../models/xamz-target-remove-targets.js";
import type { Servers } from "../servers.js";

export class Targets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Targets By Rule
   *
   * @remarks
   * Lists the targets assigned to the specified rule. The maximum number of results per page for
   * requests is 100.
   *
   * @returns Success
   *
   * @throws {@link Targets.ListTargetsByRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTargetsByRule(
    request: Targets.ListTargetsByRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Targets.ListTargetsByRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTargetsByRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEventBridgeTargetsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Targets.ListTargetsByRuleError,
      },
      options,
    );
  }

  /**
   * Put Targets
   *
   * @remarks
   * Adds the specified targets to the specified rule, or updates the targets if they are already
   * associated with the rule. Targets are the resources that are invoked when a rule is triggered.
   * The maximum number of entries per request is 10. Each rule can have up to five (5) targets
   * associated with it at one time. For a list of services you can configure as targets for events,
   * see EventBridge targets in the Amazon EventBridge User Guide . Creating rules with built-in
   * targets is supported only in the Amazon Web Services Management Console. The built-in targets
   * are: Amazon EBS CreateSnapshot API call Amazon EC2 RebootInstances API call Amazon EC2
   * StopInstances API call Amazon EC2 TerminateInstances API call For some target types, PutTargets
   * provides target-specific parameters. If the target is a Kinesis data stream, you can optionally
   * specify which shard the event goes to by using the KinesisParameters argument. To invoke a
   * command on multiple EC2 instances with one rule, you can use the RunCommandParameters field. To
   * be able to make API calls against the resources that you own, Amazon EventBridge needs the
   * appropriate permissions: For Lambda and Amazon SNS resources, EventBridge relies o
   *
   * @returns Success
   *
   * @throws {@link Targets.PutTargetsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putTargets(
    request: Targets.PutTargetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Targets.PutTargetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutTargets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutTargetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Targets.PutTargetsError,
      },
      options,
    );
  }

  /**
   * Remove Targets
   *
   * @remarks
   * Removes the specified targets from the specified rule. When the rule is triggered, those
   * targets are no longer be invoked. A successful execution of RemoveTargets doesn't guarantee all
   * targets are removed from the rule, it means that the target(s) listed in the request are
   * removed. When you remove a target, when the associated rule triggers, removed targets might
   * continue to be invoked. Allow a short period of time for changes to take effect. This action
   * can partially fail if too many requests are made at the same time. If that happens,
   * FailedEntryCount is non-zero in the response and each entry in FailedEntries provides the ID of
   * the failed target and the error code. The maximum number of entries per request is 10.
   *
   * @returns Success
   *
   * @throws {@link Targets.RemoveTargetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeTargets(
    request: Targets.RemoveTargetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Targets.RemoveTargetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RemoveTargets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRemoveTargetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Targets.RemoveTargetsError,
      },
      options,
    );
  }
}

export namespace Targets {
  export type ListTargetsByRuleRequestParams = {
    xAmzTarget: XAmzTargetAmazonEventBridgeTargetsApi;
  };

  export class ListTargetsByRuleError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTargetsByRuleError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutTargetsRequestParams = {
    xAmzTarget: XAmzTargetPutTargets;
  };

  export class PutTargetsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutTargetsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RemoveTargetsRequestParams = {
    xAmzTarget: XAmzTargetRemoveTargets;
  };

  export class RemoveTargetsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTargetsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
