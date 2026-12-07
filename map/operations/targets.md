<!-- Generated file — do not edit; regenerated with the SDK. -->

# Targets — operations

Accessor: `client.targets` · Source: `src/resources/targets.ts` · 3 operations · Request and error types: namespace `Targets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listTargetsByRule

- **Signature**: `listTargetsByRule(request: Targets.ListTargetsByRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, Targets.ListTargetsByRuleError>`
- **Wire**: `POST /#ListTargetsByRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Targets.ListTargetsByRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targets.ListTargetsByRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEventBridgeTargetsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEventBridgeTargetsApi` | `xAmzTargetAmazonEventBridgeTargetsApiSchema` | `src/models/xamz-target-amazon-event-bridge-targets-api.ts` |

### putTargets

- **Signature**: `putTargets(request: Targets.PutTargetsRequestParams, options?: RequestOptions): ApiPromise<undefined, Targets.PutTargetsError>`
- **Wire**: `POST /#PutTargets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Targets.PutTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targets.PutTargetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutTargets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutTargets` | `xAmzTargetPutTargetsSchema` | `src/models/xamz-target-put-targets.ts` |

### removeTargets

- **Signature**: `removeTargets(request: Targets.RemoveTargetsRequestParams, options?: RequestOptions): ApiPromise<undefined, Targets.RemoveTargetsError>`
- **Wire**: `POST /#RemoveTargets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Targets.RemoveTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targets.RemoveTargetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveTargets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveTargets` | `xAmzTargetRemoveTargetsSchema` | `src/models/xamz-target-remove-targets.ts` |

