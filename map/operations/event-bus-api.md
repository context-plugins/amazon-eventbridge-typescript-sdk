<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventBusApi — operations

Accessor: `client.eventBusApi` · Source: `src/resources/event-bus-api.ts` · 4 operations · Request and error types: namespace `EventBusApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEventBus

- **Signature**: `createEventBus(request: EventBusApi.CreateEventBusRequestParams, options?: RequestOptions): ApiPromise<undefined, EventBusApi.CreateEventBusError>`
- **Wire**: `POST /#CreateEventBus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EventBusApi.CreateEventBusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventBusApi.CreateEventBusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEventBridgeEventBusApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEventBridgeEventBusApi` | `xAmzTargetAmazonEventBridgeEventBusApiSchema` | `src/models/xamz-target-amazon-event-bridge-event-bus-api.ts` |

### deleteEventBus

- **Signature**: `deleteEventBus(request: EventBusApi.DeleteEventBusRequestParams, options?: RequestOptions): ApiPromise<undefined, EventBusApi.DeleteEventBusError>`
- **Wire**: `POST /#DeleteEventBus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EventBusApi.DeleteEventBusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventBusApi.DeleteEventBusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEventBus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEventBus` | `xAmzTargetDeleteEventBusSchema` | `src/models/xamz-target-delete-event-bus.ts` |

### describeEventBus

- **Signature**: `describeEventBus(request: EventBusApi.DescribeEventBusRequestParams, options?: RequestOptions): ApiPromise<undefined, EventBusApi.DescribeEventBusError>`
- **Wire**: `POST /#DescribeEventBus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EventBusApi.DescribeEventBusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventBusApi.DescribeEventBusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventBus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventBus` | `xAmzTargetDescribeEventBusSchema` | `src/models/xamz-target-describe-event-bus.ts` |

### updateEventBus

- **Signature**: `updateEventBus(request: EventBusApi.UpdateEventBusRequestParams, options?: RequestOptions): ApiPromise<undefined, EventBusApi.UpdateEventBusError>`
- **Wire**: `POST /#UpdateEventBus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EventBusApi.UpdateEventBusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventBusApi.UpdateEventBusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateEventBus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateEventBus` | `xAmzTargetUpdateEventBusSchema` | `src/models/xamz-target-update-event-bus.ts` |

