import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEventBridgeRulesApiSchema,
  type XAmzTargetAmazonEventBridgeRulesApi,
} from "../models/xamz-target-amazon-event-bridge-rules-api.js";
import {
  xAmzTargetDescribeRuleSchema,
  type XAmzTargetDescribeRule,
} from "../models/xamz-target-describe-rule.js";
import {
  xAmzTargetDisableRuleSchema,
  type XAmzTargetDisableRule,
} from "../models/xamz-target-disable-rule.js";
import { xAmzTargetEnableRuleSchema, type XAmzTargetEnableRule } from "../models/xamz-target-enable-rule.js";
import { xAmzTargetListRulesSchema, type XAmzTargetListRules } from "../models/xamz-target-list-rules.js";
import { xAmzTargetPutRuleSchema, type XAmzTargetPutRule } from "../models/xamz-target-put-rule.js";
import type { Servers } from "../servers.js";

export class Rules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Rule
   *
   * @remarks
   * Deletes the specified rule. Before you can delete the rule, you must remove all targets, using
   * RemoveTargets. When you delete a rule, incoming events might continue to match to the deleted
   * rule. Allow a short period of time for changes to take effect. If you call delete rule multiple
   * times for the same rule, all calls will succeed. When you call delete rule for a non-existent
   * custom eventbus, ResourceNotFoundException is returned. Managed rules are rules created and
   * managed by another Amazon Web Services service on your behalf. These rules are created by those
   * other Amazon Web Services services to support functionality in those services. You can delete
   * these rules using the Force option, but you should do so only if you are sure the other service
   * is not still using that rule.
   *
   * @returns Success
   *
   * @throws {@link Rules.DeleteRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRule(
    request: Rules.DeleteRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.DeleteRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEventBridgeRulesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.DeleteRuleError,
      },
      options,
    );
  }

  /**
   * Describe Rule
   *
   * @remarks
   * Describes the specified rule. DescribeRule does not list the targets of a rule. To see the
   * targets associated with a rule, use ListTargetsByRule.
   *
   * @returns Success
   *
   * @throws {@link Rules.DescribeRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRule(
    request: Rules.DescribeRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.DescribeRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.DescribeRuleError,
      },
      options,
    );
  }

  /**
   * Disable Rule
   *
   * @remarks
   * Disables the specified rule. A disabled rule won't match any events, and won't self-trigger if
   * it has a schedule expression. When you disable a rule, incoming events might continue to match
   * to the disabled rule. Allow a short period of time for changes to take effect.
   *
   * @returns Success
   *
   * @throws {@link Rules.DisableRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableRule(
    request: Rules.DisableRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.DisableRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisableRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.DisableRuleError,
      },
      options,
    );
  }

  /**
   * Enable Rule
   *
   * @remarks
   * Enables the specified rule. If the rule does not exist, the operation fails. When you enable a
   * rule, incoming events might not immediately start matching to a newly enabled rule. Allow a
   * short period of time for changes to take effect.
   *
   * @returns Success
   *
   * @throws {@link Rules.EnableRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableRule(
    request: Rules.EnableRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.EnableRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEnableRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.EnableRuleError,
      },
      options,
    );
  }

  /**
   * List Rules
   *
   * @remarks
   * Lists your Amazon EventBridge rules. You can either list all the rules or you can provide a
   * prefix to match to the rule names. The maximum number of results per page for requests is 100.
   * ListRules does not list the targets of a rule. To see the targets associated with a rule, use
   * ListTargetsByRule.
   *
   * @returns Success
   *
   * @throws {@link Rules.ListRulesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRules(
    request: Rules.ListRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.ListRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRulesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.ListRulesError,
      },
      options,
    );
  }

  /**
   * Put Rule
   *
   * @remarks
   * Creates or updates the specified rule. Rules are enabled by default, or based on value of the
   * state. You can disable a rule using DisableRule. A single rule watches for events from a single
   * event bus. Events generated by Amazon Web Services services go to your account's default event
   * bus. Events generated by SaaS partner services or applications go to the matching partner event
   * bus. If you have custom applications or services, you can specify whether their events go to
   * your default event bus or a custom event bus that you have created. For more information, see
   * CreateEventBus. If you are updating an existing rule, the rule is replaced with what you
   * specify in this PutRule command. If you omit arguments in PutRule, the old values for those
   * arguments are not kept. Instead, they are replaced with null values. When you create or update
   * a rule, incoming events might not immediately start matching to new or updated rules. Allow a
   * short period of time for changes to take effect. A rule must contain at least an EventPattern
   * or ScheduleExpression. Rules with EventPatterns are triggered when a matching event is
   * observed. Rules with ScheduleExpressions self-trigger based on the given schedule
   *
   * @returns Success
   *
   * @throws {@link Rules.PutRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putRule(
    request: Rules.PutRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.PutRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.PutRuleError,
      },
      options,
    );
  }
}

export namespace Rules {
  export type DeleteRuleRequestParams = {
    xAmzTarget: XAmzTargetAmazonEventBridgeRulesApi;
  };

  export class DeleteRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRuleRequestParams = {
    xAmzTarget: XAmzTargetDescribeRule;
  };

  export class DescribeRuleError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRuleError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisableRuleRequestParams = {
    xAmzTarget: XAmzTargetDisableRule;
  };

  export class DisableRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type EnableRuleRequestParams = {
    xAmzTarget: XAmzTargetEnableRule;
  };

  export class EnableRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListRulesRequestParams = {
    xAmzTarget: XAmzTargetListRules;
  };

  export class ListRulesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRulesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutRuleRequestParams = {
    xAmzTarget: XAmzTargetPutRule;
  };

  export class PutRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
