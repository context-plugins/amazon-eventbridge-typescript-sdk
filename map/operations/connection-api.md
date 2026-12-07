<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConnectionApi — operations

Accessor: `client.connectionApi` · Source: `src/resources/connection-api.ts` · 5 operations · Request and error types: namespace `ConnectionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConnection

- **Signature**: `createConnection(request: ConnectionApi.CreateConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ConnectionApi.CreateConnectionError>`
- **Wire**: `POST /#CreateConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ConnectionApi.CreateConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectionApi.CreateConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEventBridgeConnectionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEventBridgeConnectionApi` | `xAmzTargetAmazonEventBridgeConnectionApiSchema` | `src/models/xamz-target-amazon-event-bridge-connection-api.ts` |

### deleteConnection

- **Signature**: `deleteConnection(request: ConnectionApi.DeleteConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ConnectionApi.DeleteConnectionError>`
- **Wire**: `POST /#DeleteConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ConnectionApi.DeleteConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectionApi.DeleteConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteConnection` | `xAmzTargetDeleteConnectionSchema` | `src/models/xamz-target-delete-connection.ts` |

### describeConnection

- **Signature**: `describeConnection(request: ConnectionApi.DescribeConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ConnectionApi.DescribeConnectionError>`
- **Wire**: `POST /#DescribeConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ConnectionApi.DescribeConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectionApi.DescribeConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConnection` | `xAmzTargetDescribeConnectionSchema` | `src/models/xamz-target-describe-connection.ts` |

### listConnections

- **Signature**: `listConnections(request: ConnectionApi.ListConnectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ConnectionApi.ListConnectionsError>`
- **Wire**: `POST /#ListConnections`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ConnectionApi.ListConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectionApi.ListConnectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListConnections` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListConnections` | `xAmzTargetListConnectionsSchema` | `src/models/xamz-target-list-connections.ts` |

### updateConnection

- **Signature**: `updateConnection(request: ConnectionApi.UpdateConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, ConnectionApi.UpdateConnectionError>`
- **Wire**: `POST /#UpdateConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ConnectionApi.UpdateConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectionApi.UpdateConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateConnection` | `xAmzTargetUpdateConnectionSchema` | `src/models/xamz-target-update-connection.ts` |

