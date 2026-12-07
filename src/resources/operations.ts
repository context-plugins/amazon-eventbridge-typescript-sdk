import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEventBridgeOperationsApiSchema,
  type XAmzTargetAmazonEventBridgeOperationsApi,
} from "../models/xamz-target-amazon-event-bridge-operations-api.js";
import {
  xAmzTargetDeactivateEventSourceSchema,
  type XAmzTargetDeactivateEventSource,
} from "../models/xamz-target-deactivate-event-source.js";
import {
  xAmzTargetDeauthorizeConnectionSchema,
  type XAmzTargetDeauthorizeConnection,
} from "../models/xamz-target-deauthorize-connection.js";
import {
  xAmzTargetDescribeEventSourceSchema,
  type XAmzTargetDescribeEventSource,
} from "../models/xamz-target-describe-event-source.js";
import {
  xAmzTargetListEventSourcesSchema,
  type XAmzTargetListEventSources,
} from "../models/xamz-target-list-event-sources.js";
import {
  xAmzTargetListPartnerEventSourceAccountsSchema,
  type XAmzTargetListPartnerEventSourceAccounts,
} from "../models/xamz-target-list-partner-event-source-accounts.js";
import {
  xAmzTargetListRuleNamesByTargetSchema,
  type XAmzTargetListRuleNamesByTarget,
} from "../models/xamz-target-list-rule-names-by-target.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetPutPartnerEventsSchema,
  type XAmzTargetPutPartnerEvents,
} from "../models/xamz-target-put-partner-events.js";
import {
  xAmzTargetPutPermissionSchema,
  type XAmzTargetPutPermission,
} from "../models/xamz-target-put-permission.js";
import {
  xAmzTargetRemovePermissionSchema,
  type XAmzTargetRemovePermission,
} from "../models/xamz-target-remove-permission.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetTestEventPatternSchema,
  type XAmzTargetTestEventPattern,
} from "../models/xamz-target-test-event-pattern.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Activate Event Source
   *
   * @remarks
   * Activates a partner event source that has been deactivated. Once activated, your matching event
   * bus will start receiving events from the event source.
   *
   * @returns Success
   *
   * @throws {@link Operations.ActivateEventSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  activateEventSource(
    request: Operations.ActivateEventSourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ActivateEventSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ActivateEventSource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEventBridgeOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ActivateEventSourceError,
      },
      options,
    );
  }

  /**
   * Deactivate Event Source
   *
   * @remarks
   * You can use this operation to temporarily stop receiving events from the specified partner
   * event source. The matching event bus is not deleted. When you deactivate a partner event
   * source, the source goes into PENDING state. If it remains in PENDING state for more than two
   * weeks, it is deleted. To activate a deactivated partner event source, use ActivateEventSource.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeactivateEventSourceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deactivateEventSource(
    request: Operations.DeactivateEventSourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeactivateEventSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeactivateEventSource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeactivateEventSourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeactivateEventSourceError,
      },
      options,
    );
  }

  /**
   * Deauthorize Connection
   *
   * @remarks
   * Removes all authorization parameters from the connection. This lets you remove the secret from
   * the connection so you can reuse it without having to create a new connection.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeauthorizeConnectionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deauthorizeConnection(
    request: Operations.DeauthorizeConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeauthorizeConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeauthorizeConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeauthorizeConnectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeauthorizeConnectionError,
      },
      options,
    );
  }

  /**
   * Describe Event Source
   *
   * @remarks
   * This operation lists details about a partner event source that is shared with your account.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeEventSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventSource(
    request: Operations.DescribeEventSourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeEventSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEventSource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEventSourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeEventSourceError,
      },
      options,
    );
  }

  /**
   * List Event Sources
   *
   * @remarks
   * You can use this to see all the partner event sources that have been shared with your Amazon
   * Web Services account. For more information about partner event sources, see CreateEventBus.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEventSourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEventSources(
    request: Operations.ListEventSourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListEventSourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEventSources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEventSourcesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListEventSourcesError,
      },
      options,
    );
  }

  /**
   * List Partner Event Source Accounts
   *
   * @remarks
   * An SaaS partner can use this operation to display the Amazon Web Services account ID that a
   * particular partner event source name is associated with. This operation is not used by Amazon
   * Web Services customers.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPartnerEventSourceAccountsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPartnerEventSourceAccounts(
    request: Operations.ListPartnerEventSourceAccountsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListPartnerEventSourceAccountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPartnerEventSourceAccounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListPartnerEventSourceAccountsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListPartnerEventSourceAccountsError,
      },
      options,
    );
  }

  /**
   * List Rule Names By Target
   *
   * @remarks
   * Lists the rules for the specified target. You can see which of the rules in Amazon EventBridge
   * can invoke a specific target in your account. The maximum number of results per page for
   * requests is 100.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRuleNamesByTargetError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRuleNamesByTarget(
    request: Operations.ListRuleNamesByTargetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListRuleNamesByTargetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRuleNamesByTarget"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRuleNamesByTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListRuleNamesByTargetError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Displays the tags associated with an EventBridge resource. In EventBridge, rules and event
   * buses can be tagged.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: Operations.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Put Partner Events
   *
   * @remarks
   * This is used by SaaS partners to write events to a customer's partner event bus. Amazon Web
   * Services customers do not use this operation. For information on calculating event batch size,
   * see Calculating EventBridge PutEvents event entry size in the EventBridge User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutPartnerEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putPartnerEvents(
    request: Operations.PutPartnerEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutPartnerEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutPartnerEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutPartnerEventsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutPartnerEventsError,
      },
      options,
    );
  }

  /**
   * Put Permission
   *
   * @remarks
   * Running PutPermission permits the specified Amazon Web Services account or Amazon Web Services
   * organization to put events to the specified event bus. Amazon EventBridge rules in your account
   * are triggered by these events arriving to an event bus in your account. For another account to
   * send events to your account, that external account must have an EventBridge rule with your
   * account's event bus as a target. To enable multiple Amazon Web Services accounts to put events
   * to your event bus, run PutPermission once for each of these accounts. Or, if all the accounts
   * are members of the same Amazon Web Services organization, you can run PutPermission once
   * specifying Principal as "*" and specifying the Amazon Web Services organization ID in
   * Condition, to grant permissions to all accounts in that organization. If you grant permissions
   * using an organization, then accounts in that organization must specify a RoleArn with proper
   * permissions when they use PutTarget to add your account's event bus as a target. For more
   * information, see Sending and Receiving Events Between Amazon Web Services Accounts in the
   * Amazon EventBridge User Guide. The permission policy on the event bus cannot exceed 10 KB i
   *
   * @returns Success
   *
   * @throws {@link Operations.PutPermissionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putPermission(
    request: Operations.PutPermissionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutPermissionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutPermission"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutPermissionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutPermissionError,
      },
      options,
    );
  }

  /**
   * Remove Permission
   *
   * @remarks
   * Revokes the permission of another Amazon Web Services account to be able to put events to the
   * specified event bus. Specify the account to revoke by the StatementId value that you associated
   * with the account when you granted it permission with PutPermission. You can find the
   * StatementId by using DescribeEventBus.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemovePermissionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removePermission(
    request: Operations.RemovePermissionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RemovePermissionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RemovePermission"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRemovePermissionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RemovePermissionError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Assigns one or more tags (key-value pairs) to the specified EventBridge resource. Tags can help
   * you organize and categorize your resources. You can also use them to scope user permissions by
   * granting a user permission to access or change only resources with certain tag values. In
   * EventBridge, rules and event buses can be tagged. Tags don't have any semantic meaning to
   * Amazon Web Services and are interpreted strictly as strings of characters. You can use the
   * TagResource action with a resource that already has tags. If you specify a new tag key, this
   * tag is appended to the list of tags associated with the resource. If you specify a tag key that
   * is already associated with the resource, the new tag value that you specify replaces the
   * previous value for that tag. You can associate as many as 50 tags with a resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Test Event Pattern
   *
   * @remarks
   * Tests whether the specified event pattern matches the provided event. Most services in Amazon
   * Web Services treat : or / as the same character in Amazon Resource Names (ARNs). However,
   * EventBridge uses an exact match in event patterns and rules. Be sure to use the correct ARN
   * characters when creating event patterns so that they match the ARN syntax in the event you want
   * to match.
   *
   * @returns Success
   *
   * @throws {@link Operations.TestEventPatternError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  testEventPattern(
    request: Operations.TestEventPatternRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TestEventPatternError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TestEventPattern"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTestEventPatternSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TestEventPatternError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from the specified EventBridge resource. In Amazon EventBridge, rules
   * and event buses can be tagged.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type ActivateEventSourceRequestParams = {
    xAmzTarget: XAmzTargetAmazonEventBridgeOperationsApi;
  };

  export class ActivateEventSourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ActivateEventSourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeactivateEventSourceRequestParams = {
    xAmzTarget: XAmzTargetDeactivateEventSource;
  };

  export class DeactivateEventSourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeactivateEventSourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeauthorizeConnectionRequestParams = {
    xAmzTarget: XAmzTargetDeauthorizeConnection;
  };

  export class DeauthorizeConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeauthorizeConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventSourceRequestParams = {
    xAmzTarget: XAmzTargetDescribeEventSource;
  };

  export class DescribeEventSourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventSourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListEventSourcesRequestParams = {
    xAmzTarget: XAmzTargetListEventSources;
  };

  export class ListEventSourcesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListEventSourcesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPartnerEventSourceAccountsRequestParams = {
    xAmzTarget: XAmzTargetListPartnerEventSourceAccounts;
  };

  export class ListPartnerEventSourceAccountsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPartnerEventSourceAccountsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRuleNamesByTargetRequestParams = {
    xAmzTarget: XAmzTargetListRuleNamesByTarget;
  };

  export class ListRuleNamesByTargetError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRuleNamesByTargetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutPartnerEventsRequestParams = {
    xAmzTarget: XAmzTargetPutPartnerEvents;
  };

  export class PutPartnerEventsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutPartnerEventsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutPermissionRequestParams = {
    xAmzTarget: XAmzTargetPutPermission;
  };

  export class PutPermissionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutPermissionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RemovePermissionRequestParams = {
    xAmzTarget: XAmzTargetRemovePermission;
  };

  export class RemovePermissionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemovePermissionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TestEventPatternRequestParams = {
    xAmzTarget: XAmzTargetTestEventPattern;
  };

  export class TestEventPatternError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TestEventPatternError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
