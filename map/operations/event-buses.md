<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventBuses — operations

Accessor: `client.eventBuses` · Source: `src/resources/event-buses.ts` · 4 operations · Request and error types: namespace `EventBuses`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEventBus2

- **Signature**: `createEventBus2(request: EventBuses.CreateEventBus2Request, options?: RequestOptions): ApiPromise<undefined, EventBuses.CreateEventBus2Error>`
- **Wire**: `POST /#CreateEventBus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EventBuses.CreateEventBus2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventBuses.CreateEventBus2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateEventBus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateEventBus` | `xAmzTargetCreateEventBusSchema` | `src/models/xamz-target-create-event-bus.ts` |

### deleteEventBus2

- **Signature**: `deleteEventBus2(request: EventBuses.DeleteEventBus2Request, options?: RequestOptions): ApiPromise<undefined, EventBuses.DeleteEventBus2Error>`
- **Wire**: `POST /#DeleteEventBus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EventBuses.DeleteEventBus2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventBuses.DeleteEventBus2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEventBus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEventBus` | `xAmzTargetDeleteEventBusSchema` | `src/models/xamz-target-delete-event-bus.ts` |

### describeEventBus2

- **Signature**: `describeEventBus2(request: EventBuses.DescribeEventBus2Request, options?: RequestOptions): ApiPromise<undefined, EventBuses.DescribeEventBus2Error>`
- **Wire**: `POST /#DescribeEventBus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EventBuses.DescribeEventBus2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventBuses.DescribeEventBus2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventBus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventBus` | `xAmzTargetDescribeEventBusSchema` | `src/models/xamz-target-describe-event-bus.ts` |

### listEventBuses

- **Signature**: `listEventBuses(request: EventBuses.ListEventBusesRequestParams, options?: RequestOptions): ApiPromise<undefined, EventBuses.ListEventBusesError>`
- **Wire**: `POST /#ListEventBuses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `EventBuses.ListEventBusesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventBuses.ListEventBusesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEventBridgeEventBusesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEventBridgeEventBusesApi` | `xAmzTargetAmazonEventBridgeEventBusesApiSchema` | `src/models/xamz-target-amazon-event-bridge-event-buses-api.ts` |

