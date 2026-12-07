<!-- Generated file — do not edit; regenerated with the SDK. -->

# Archives — operations

Accessor: `client.archives` · Source: `src/resources/archives.ts` · 5 operations · Request and error types: namespace `Archives`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createArchive

- **Signature**: `createArchive(request: Archives.CreateArchiveRequestParams, options?: RequestOptions): ApiPromise<undefined, Archives.CreateArchiveError>`
- **Wire**: `POST /#CreateArchive`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Archives.CreateArchiveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Archives.CreateArchiveRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEventBridgeArchivesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEventBridgeArchivesApi` | `xAmzTargetAmazonEventBridgeArchivesApiSchema` | `src/models/xamz-target-amazon-event-bridge-archives-api.ts` |

### deleteArchive

- **Signature**: `deleteArchive(request: Archives.DeleteArchiveRequestParams, options?: RequestOptions): ApiPromise<undefined, Archives.DeleteArchiveError>`
- **Wire**: `POST /#DeleteArchive`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Archives.DeleteArchiveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Archives.DeleteArchiveRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteArchive` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteArchive` | `xAmzTargetDeleteArchiveSchema` | `src/models/xamz-target-delete-archive.ts` |

### describeArchive

- **Signature**: `describeArchive(request: Archives.DescribeArchiveRequestParams, options?: RequestOptions): ApiPromise<undefined, Archives.DescribeArchiveError>`
- **Wire**: `POST /#DescribeArchive`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Archives.DescribeArchiveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Archives.DescribeArchiveRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeArchive` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeArchive` | `xAmzTargetDescribeArchiveSchema` | `src/models/xamz-target-describe-archive.ts` |

### listArchives

- **Signature**: `listArchives(request: Archives.ListArchivesRequestParams, options?: RequestOptions): ApiPromise<undefined, Archives.ListArchivesError>`
- **Wire**: `POST /#ListArchives`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Archives.ListArchivesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Archives.ListArchivesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListArchives` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListArchives` | `xAmzTargetListArchivesSchema` | `src/models/xamz-target-list-archives.ts` |

### updateArchive

- **Signature**: `updateArchive(request: Archives.UpdateArchiveRequestParams, options?: RequestOptions): ApiPromise<undefined, Archives.UpdateArchiveError>`
- **Wire**: `POST /#UpdateArchive`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEventbridgeError` with `kind: "api"`, an instance of `Archives.UpdateArchiveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Archives.UpdateArchiveRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateArchive` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateArchive` | `xAmzTargetUpdateArchiveSchema` | `src/models/xamz-target-update-archive.ts` |

