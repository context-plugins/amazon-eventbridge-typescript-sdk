<!-- Generated file — do not edit; regenerated with the SDK. -->

# EndpointApi — operations

Accessor: `client.endpointApi` · Source: `src/resources/endpoint-api.ts` · 5 operations · Request and error types: namespace `EndpointApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEndpoint

- **Signature**: `createEndpoint(request: EndpointApi.CreateEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, EndpointApi.CreateEndpointError>`
- **Wire**: `POST /#CreateEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EndpointApi.CreateEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EndpointApi.CreateEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEventBridgeEndpointApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEventBridgeEndpointApi` | `xAmzTargetAmazonEventBridgeEndpointApiSchema` | `src/models/xamz-target-amazon-event-bridge-endpoint-api.ts` |

### deleteEndpoint

- **Signature**: `deleteEndpoint(request: EndpointApi.DeleteEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, EndpointApi.DeleteEndpointError>`
- **Wire**: `POST /#DeleteEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EndpointApi.DeleteEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EndpointApi.DeleteEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEndpoint` | `xAmzTargetDeleteEndpointSchema` | `src/models/xamz-target-delete-endpoint.ts` |

### describeEndpoint

- **Signature**: `describeEndpoint(request: EndpointApi.DescribeEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, EndpointApi.DescribeEndpointError>`
- **Wire**: `POST /#DescribeEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EndpointApi.DescribeEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EndpointApi.DescribeEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEndpoint` | `xAmzTargetDescribeEndpointSchema` | `src/models/xamz-target-describe-endpoint.ts` |

### listEndpoints

- **Signature**: `listEndpoints(request: EndpointApi.ListEndpointsRequestParams, options?: RequestOptions): ApiPromise<undefined, EndpointApi.ListEndpointsError>`
- **Wire**: `POST /#ListEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EndpointApi.ListEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EndpointApi.ListEndpointsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEndpoints` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEndpoints` | `xAmzTargetListEndpointsSchema` | `src/models/xamz-target-list-endpoints.ts` |

### updateEndpoint

- **Signature**: `updateEndpoint(request: EndpointApi.UpdateEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, EndpointApi.UpdateEndpointError>`
- **Wire**: `POST /#UpdateEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EndpointApi.UpdateEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EndpointApi.UpdateEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateEndpoint` | `xAmzTargetUpdateEndpointSchema` | `src/models/xamz-target-update-endpoint.ts` |

