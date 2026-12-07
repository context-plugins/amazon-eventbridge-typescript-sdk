<!-- Generated file — do not edit; regenerated with the SDK. -->

# Rules — operations

Accessor: `client.rules` · Source: `src/resources/rules.ts` · 6 operations · Request and error types: namespace `Rules`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteRule

- **Signature**: `deleteRule(request: Rules.DeleteRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, Rules.DeleteRuleError>`
- **Wire**: `POST /#DeleteRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Rules.DeleteRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.DeleteRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEventBridgeRulesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEventBridgeRulesApi` | `xAmzTargetAmazonEventBridgeRulesApiSchema` | `src/models/xamz-target-amazon-event-bridge-rules-api.ts` |

### describeRule

- **Signature**: `describeRule(request: Rules.DescribeRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, Rules.DescribeRuleError>`
- **Wire**: `POST /#DescribeRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Rules.DescribeRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.DescribeRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRule` | `xAmzTargetDescribeRuleSchema` | `src/models/xamz-target-describe-rule.ts` |

### disableRule

- **Signature**: `disableRule(request: Rules.DisableRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, Rules.DisableRuleError>`
- **Wire**: `POST /#DisableRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Rules.DisableRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.DisableRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableRule` | `xAmzTargetDisableRuleSchema` | `src/models/xamz-target-disable-rule.ts` |

### enableRule

- **Signature**: `enableRule(request: Rules.EnableRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, Rules.EnableRuleError>`
- **Wire**: `POST /#EnableRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Rules.EnableRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.EnableRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableRule` | `xAmzTargetEnableRuleSchema` | `src/models/xamz-target-enable-rule.ts` |

### listRules

- **Signature**: `listRules(request: Rules.ListRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, Rules.ListRulesError>`
- **Wire**: `POST /#ListRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Rules.ListRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.ListRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRules` | `xAmzTargetListRulesSchema` | `src/models/xamz-target-list-rules.ts` |

### putRule

- **Signature**: `putRule(request: Rules.PutRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, Rules.PutRuleError>`
- **Wire**: `POST /#PutRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Rules.PutRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.PutRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRule` | `xAmzTargetPutRuleSchema` | `src/models/xamz-target-put-rule.ts` |

