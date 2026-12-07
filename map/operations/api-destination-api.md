<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApiDestinationApi — operations

Accessor: `client.apiDestinationApi` · Source: `src/resources/api-destination-api.ts` · 5 operations · Request and error types: namespace `ApiDestinationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApiDestination

- **Signature**: `createApiDestination(request: ApiDestinationApi.CreateApiDestinationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiDestinationApi.CreateApiDestinationError>`
- **Wire**: `POST /#CreateApiDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ApiDestinationApi.CreateApiDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiDestinationApi.CreateApiDestinationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteApiDestination

- **Signature**: `deleteApiDestination(request: ApiDestinationApi.DeleteApiDestinationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiDestinationApi.DeleteApiDestinationError>`
- **Wire**: `POST /#DeleteApiDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ApiDestinationApi.DeleteApiDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiDestinationApi.DeleteApiDestinationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteApiDestination` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteApiDestination` | `xAmzTargetDeleteApiDestinationSchema` | `src/models/xamz-target-delete-api-destination.ts` |

### describeApiDestination

- **Signature**: `describeApiDestination(request: ApiDestinationApi.DescribeApiDestinationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiDestinationApi.DescribeApiDestinationError>`
- **Wire**: `POST /#DescribeApiDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ApiDestinationApi.DescribeApiDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiDestinationApi.DescribeApiDestinationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeApiDestination` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeApiDestination` | `xAmzTargetDescribeApiDestinationSchema` | `src/models/xamz-target-describe-api-destination.ts` |

### listApiDestinations

- **Signature**: `listApiDestinations(request: ApiDestinationApi.ListApiDestinationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiDestinationApi.ListApiDestinationsError>`
- **Wire**: `POST /#ListApiDestinations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ApiDestinationApi.ListApiDestinationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiDestinationApi.ListApiDestinationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListApiDestinations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListApiDestinations` | `xAmzTargetListApiDestinationsSchema` | `src/models/xamz-target-list-api-destinations.ts` |

### updateApiDestination

- **Signature**: `updateApiDestination(request: ApiDestinationApi.UpdateApiDestinationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiDestinationApi.UpdateApiDestinationError>`
- **Wire**: `POST /#UpdateApiDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ApiDestinationApi.UpdateApiDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiDestinationApi.UpdateApiDestinationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateApiDestination` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateApiDestination` | `xAmzTargetUpdateApiDestinationSchema` | `src/models/xamz-target-update-api-destination.ts` |

