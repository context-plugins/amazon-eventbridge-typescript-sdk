<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 14 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### activateEventSource

- **Signature**: `activateEventSource(request: Operations.ActivateEventSourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ActivateEventSourceError>`
- **Wire**: `POST /#ActivateEventSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.ActivateEventSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ActivateEventSourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEventBridgeOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEventBridgeOperationsApi` | `xAmzTargetAmazonEventBridgeOperationsApiSchema` | `src/models/xamz-target-amazon-event-bridge-operations-api.ts` |

### deactivateEventSource

- **Signature**: `deactivateEventSource(request: Operations.DeactivateEventSourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeactivateEventSourceError>`
- **Wire**: `POST /#DeactivateEventSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.DeactivateEventSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeactivateEventSourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeactivateEventSource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeactivateEventSource` | `xAmzTargetDeactivateEventSourceSchema` | `src/models/xamz-target-deactivate-event-source.ts` |

### deauthorizeConnection

- **Signature**: `deauthorizeConnection(request: Operations.DeauthorizeConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeauthorizeConnectionError>`
- **Wire**: `POST /#DeauthorizeConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.DeauthorizeConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeauthorizeConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeauthorizeConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeauthorizeConnection` | `xAmzTargetDeauthorizeConnectionSchema` | `src/models/xamz-target-deauthorize-connection.ts` |

### describeEventSource

- **Signature**: `describeEventSource(request: Operations.DescribeEventSourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeEventSourceError>`
- **Wire**: `POST /#DescribeEventSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.DescribeEventSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeEventSourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventSource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventSource` | `xAmzTargetDescribeEventSourceSchema` | `src/models/xamz-target-describe-event-source.ts` |

### listEventSources

- **Signature**: `listEventSources(request: Operations.ListEventSourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListEventSourcesError>`
- **Wire**: `POST /#ListEventSources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.ListEventSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEventSourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEventSources` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEventSources` | `xAmzTargetListEventSourcesSchema` | `src/models/xamz-target-list-event-sources.ts` |

### listPartnerEventSourceAccounts

- **Signature**: `listPartnerEventSourceAccounts(request: Operations.ListPartnerEventSourceAccountsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListPartnerEventSourceAccountsError>`
- **Wire**: `POST /#ListPartnerEventSourceAccounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.ListPartnerEventSourceAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPartnerEventSourceAccountsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPartnerEventSourceAccounts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPartnerEventSourceAccounts` | `xAmzTargetListPartnerEventSourceAccountsSchema` | `src/models/xamz-target-list-partner-event-source-accounts.ts` |

### listRuleNamesByTarget

- **Signature**: `listRuleNamesByTarget(request: Operations.ListRuleNamesByTargetRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListRuleNamesByTargetError>`
- **Wire**: `POST /#ListRuleNamesByTarget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.ListRuleNamesByTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRuleNamesByTargetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRuleNamesByTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRuleNamesByTarget` | `xAmzTargetListRuleNamesByTargetSchema` | `src/models/xamz-target-list-rule-names-by-target.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### putPartnerEvents

- **Signature**: `putPartnerEvents(request: Operations.PutPartnerEventsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutPartnerEventsError>`
- **Wire**: `POST /#PutPartnerEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.PutPartnerEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutPartnerEventsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutPartnerEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutPartnerEvents` | `xAmzTargetPutPartnerEventsSchema` | `src/models/xamz-target-put-partner-events.ts` |

### putPermission

- **Signature**: `putPermission(request: Operations.PutPermissionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutPermissionError>`
- **Wire**: `POST /#PutPermission`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.PutPermissionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutPermissionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutPermission` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutPermission` | `xAmzTargetPutPermissionSchema` | `src/models/xamz-target-put-permission.ts` |

### removePermission

- **Signature**: `removePermission(request: Operations.RemovePermissionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RemovePermissionError>`
- **Wire**: `POST /#RemovePermission`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.RemovePermissionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemovePermissionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemovePermission` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemovePermission` | `xAmzTargetRemovePermissionSchema` | `src/models/xamz-target-remove-permission.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### testEventPattern

- **Signature**: `testEventPattern(request: Operations.TestEventPatternRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TestEventPatternError>`
- **Wire**: `POST /#TestEventPattern`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.TestEventPatternError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TestEventPatternRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTestEventPattern` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTestEventPattern` | `xAmzTargetTestEventPatternSchema` | `src/models/xamz-target-test-event-pattern.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

