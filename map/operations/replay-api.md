<!-- Generated file — do not edit; regenerated with the SDK. -->

# ReplayApi — operations

Accessor: `client.replayApi` · Source: `src/resources/replay-api.ts` · 4 operations · Request and error types: namespace `ReplayApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelReplay

- **Signature**: `cancelReplay(request: ReplayApi.CancelReplayRequestParams, options?: RequestOptions): ApiPromise<undefined, ReplayApi.CancelReplayError>`
- **Wire**: `POST /#CancelReplay`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ReplayApi.CancelReplayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplayApi.CancelReplayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEventBridgeReplayApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEventBridgeReplayApi` | `xAmzTargetAmazonEventBridgeReplayApiSchema` | `src/models/xamz-target-amazon-event-bridge-replay-api.ts` |

### describeReplay

- **Signature**: `describeReplay(request: ReplayApi.DescribeReplayRequestParams, options?: RequestOptions): ApiPromise<undefined, ReplayApi.DescribeReplayError>`
- **Wire**: `POST /#DescribeReplay`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ReplayApi.DescribeReplayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplayApi.DescribeReplayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplay` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplay` | `xAmzTargetDescribeReplaySchema` | `src/models/xamz-target-describe-replay.ts` |

### listReplays

- **Signature**: `listReplays(request: ReplayApi.ListReplaysRequestParams, options?: RequestOptions): ApiPromise<undefined, ReplayApi.ListReplaysError>`
- **Wire**: `POST /#ListReplays`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ReplayApi.ListReplaysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplayApi.ListReplaysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListReplays` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListReplays` | `xAmzTargetListReplaysSchema` | `src/models/xamz-target-list-replays.ts` |

### startReplay

- **Signature**: `startReplay(request: ReplayApi.StartReplayRequestParams, options?: RequestOptions): ApiPromise<undefined, ReplayApi.StartReplayError>`
- **Wire**: `POST /#StartReplay`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `ReplayApi.StartReplayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplayApi.StartReplayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartReplay` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartReplay` | `xAmzTargetStartReplaySchema` | `src/models/xamz-target-start-replay.ts` |

