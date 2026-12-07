<!-- Generated file — do not edit; regenerated with the SDK. -->

# PartnerEventSourceApi — operations

Accessor: `client.partnerEventSourceApi` · Source: `src/resources/partner-event-source-api.ts` · 4 operations · Request and error types: namespace `PartnerEventSourceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPartnerEventSource

- **Signature**: `createPartnerEventSource(request: PartnerEventSourceApi.CreatePartnerEventSourceRequestParams, options?: RequestOptions): ApiPromise<undefined, PartnerEventSourceApi.CreatePartnerEventSourceError>`
- **Wire**: `POST /#CreatePartnerEventSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `PartnerEventSourceApi.CreatePartnerEventSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PartnerEventSourceApi.CreatePartnerEventSourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEventBridgePartnerEventSourceApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEventBridgePartnerEventSourceApi` | `xAmzTargetAmazonEventBridgePartnerEventSourceApiSchema` | `src/models/xamz-target-amazon-event-bridge-partner-event-source-api.ts` |

### deletePartnerEventSource

- **Signature**: `deletePartnerEventSource(request: PartnerEventSourceApi.DeletePartnerEventSourceRequestParams, options?: RequestOptions): ApiPromise<undefined, PartnerEventSourceApi.DeletePartnerEventSourceError>`
- **Wire**: `POST /#DeletePartnerEventSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `PartnerEventSourceApi.DeletePartnerEventSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PartnerEventSourceApi.DeletePartnerEventSourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeletePartnerEventSource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeletePartnerEventSource` | `xAmzTargetDeletePartnerEventSourceSchema` | `src/models/xamz-target-delete-partner-event-source.ts` |

### describePartnerEventSource

- **Signature**: `describePartnerEventSource(request: PartnerEventSourceApi.DescribePartnerEventSourceRequestParams, options?: RequestOptions): ApiPromise<undefined, PartnerEventSourceApi.DescribePartnerEventSourceError>`
- **Wire**: `POST /#DescribePartnerEventSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `PartnerEventSourceApi.DescribePartnerEventSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PartnerEventSourceApi.DescribePartnerEventSourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePartnerEventSource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePartnerEventSource` | `xAmzTargetDescribePartnerEventSourceSchema` | `src/models/xamz-target-describe-partner-event-source.ts` |

### listPartnerEventSources

- **Signature**: `listPartnerEventSources(request: PartnerEventSourceApi.ListPartnerEventSourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, PartnerEventSourceApi.ListPartnerEventSourcesError>`
- **Wire**: `POST /#ListPartnerEventSources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `PartnerEventSourceApi.ListPartnerEventSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PartnerEventSourceApi.ListPartnerEventSourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPartnerEventSources` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPartnerEventSources` | `xAmzTargetListPartnerEventSourcesSchema` | `src/models/xamz-target-list-partner-event-sources.ts` |

