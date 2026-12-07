# Reference

> Source: [AmazonEventbridgeClient](src/client.ts)

## ApiDestinationApi

> Source: [ApiDestinationApi](src/resources/api-destination-api.ts)

<details>
<summary><code>createApiDestination(request: ApiDestinationApi.CreateApiDestinationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApiDestinationApi.CreateApiDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an API destination, which is an HTTP invocation endpoint configured as a target for events. API destinations do not support private destinations, such as interface VPC endpoints. For more information, see API destinations in the EventBridge User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.apiDestinationApi.createApiDestination({
    xAmzTarget: XAmzTarget.AwsEventsCreateApiDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiDestinationApi.CreateApiDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiDestinationApi
  .createApiDestination({ xAmzTarget: XAmzTarget.AwsEventsCreateApiDestination })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiDestinationApi.createApiDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiDestinationApi.CreateApiDestinationError](src/resources/api-destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiDestinationApi.createApiDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiDestinationApi.CreateApiDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApiDestination(request: ApiDestinationApi.DeleteApiDestinationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApiDestinationApi.DeleteApiDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified API destination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.apiDestinationApi.deleteApiDestination({
    xAmzTarget: XAmzTargetDeleteApiDestination.AwsEventsDeleteApiDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiDestinationApi.DeleteApiDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiDestinationApi
  .deleteApiDestination({ xAmzTarget: XAmzTargetDeleteApiDestination.AwsEventsDeleteApiDestination })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteApiDestination](src/models/xamz-target-delete-api-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiDestinationApi.deleteApiDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiDestinationApi.DeleteApiDestinationError](src/resources/api-destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiDestinationApi.deleteApiDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiDestinationApi.DeleteApiDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeApiDestination(request: ApiDestinationApi.DescribeApiDestinationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApiDestinationApi.DescribeApiDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about an API destination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.apiDestinationApi.describeApiDestination({
    xAmzTarget: XAmzTargetDescribeApiDestination.AwsEventsDescribeApiDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiDestinationApi.DescribeApiDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiDestinationApi
  .describeApiDestination({ xAmzTarget: XAmzTargetDescribeApiDestination.AwsEventsDescribeApiDestination })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeApiDestination](src/models/xamz-target-describe-api-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiDestinationApi.describeApiDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiDestinationApi.DescribeApiDestinationError](src/resources/api-destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiDestinationApi.describeApiDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiDestinationApi.DescribeApiDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApiDestinations(request: ApiDestinationApi.ListApiDestinationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApiDestinationApi.ListApiDestinationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of API destination in the account in the current Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.apiDestinationApi.listApiDestinations({
    xAmzTarget: XAmzTargetListApiDestinations.AwsEventsListApiDestinations,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiDestinationApi.ListApiDestinationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiDestinationApi
  .listApiDestinations({ xAmzTarget: XAmzTargetListApiDestinations.AwsEventsListApiDestinations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListApiDestinations](src/models/xamz-target-list-api-destinations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiDestinationApi.listApiDestinations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiDestinationApi.ListApiDestinationsError](src/resources/api-destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiDestinationApi.listApiDestinations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiDestinationApi.ListApiDestinationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApiDestination(request: ApiDestinationApi.UpdateApiDestinationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApiDestinationApi.UpdateApiDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an API destination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.apiDestinationApi.updateApiDestination({
    xAmzTarget: XAmzTargetUpdateApiDestination.AwsEventsUpdateApiDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiDestinationApi.UpdateApiDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiDestinationApi
  .updateApiDestination({ xAmzTarget: XAmzTargetUpdateApiDestination.AwsEventsUpdateApiDestination })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateApiDestination](src/models/xamz-target-update-api-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiDestinationApi.updateApiDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiDestinationApi.UpdateApiDestinationError](src/resources/api-destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiDestinationApi.updateApiDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiDestinationApi.UpdateApiDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Archives

> Source: [Archives](src/resources/archives.ts)

<details>
<summary><code>createArchive(request: Archives.CreateArchiveRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Archives.CreateArchiveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an archive of events with the specified settings. When you create an archive, incoming events might not immediately start being sent to the archive. Allow a short period of time for changes to take effect. If you do not specify a pattern to filter events sent to the archive, all events are sent to the archive except replayed events. Replayed events are not sent to an archive. If you have specified that EventBridge use a customer managed key for encrypting the source event bus, we strongly recommend you also specify a customer managed key for any archives for the event bus as well. For more information, see Encrypting archives in the Amazon EventBridge User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.archives.createArchive({
    xAmzTarget: XAmzTargetAmazonEventBridgeArchivesApi.AwsEventsCreateArchive,
  });
} catch (err) {
  // TODO: Handle 'err' of type Archives.CreateArchiveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archives
  .createArchive({ xAmzTarget: XAmzTargetAmazonEventBridgeArchivesApi.AwsEventsCreateArchive })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEventBridgeArchivesApi](src/models/xamz-target-amazon-event-bridge-archives-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archives.createArchive(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Archives.CreateArchiveError](src/resources/archives.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archives.createArchive(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Archives.CreateArchiveError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteArchive(request: Archives.DeleteArchiveRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Archives.DeleteArchiveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified archive.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.archives.deleteArchive({ xAmzTarget: XAmzTargetDeleteArchive.AwsEventsDeleteArchive });
} catch (err) {
  // TODO: Handle 'err' of type Archives.DeleteArchiveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archives
  .deleteArchive({ xAmzTarget: XAmzTargetDeleteArchive.AwsEventsDeleteArchive })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteArchive](src/models/xamz-target-delete-archive.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archives.deleteArchive(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Archives.DeleteArchiveError](src/resources/archives.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archives.deleteArchive(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Archives.DeleteArchiveError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeArchive(request: Archives.DescribeArchiveRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Archives.DescribeArchiveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about an archive.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.archives.describeArchive({ xAmzTarget: XAmzTargetDescribeArchive.AwsEventsDescribeArchive });
} catch (err) {
  // TODO: Handle 'err' of type Archives.DescribeArchiveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archives
  .describeArchive({ xAmzTarget: XAmzTargetDescribeArchive.AwsEventsDescribeArchive })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeArchive](src/models/xamz-target-describe-archive.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archives.describeArchive(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Archives.DescribeArchiveError](src/resources/archives.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archives.describeArchive(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Archives.DescribeArchiveError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listArchives(request: Archives.ListArchivesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Archives.ListArchivesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your archives. You can either list all the archives or you can provide a prefix to match to the archive names. Filter parameters are exclusive.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.archives.listArchives({ xAmzTarget: XAmzTargetListArchives.AwsEventsListArchives });
} catch (err) {
  // TODO: Handle 'err' of type Archives.ListArchivesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archives
  .listArchives({ xAmzTarget: XAmzTargetListArchives.AwsEventsListArchives })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListArchives](src/models/xamz-target-list-archives.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archives.listArchives(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Archives.ListArchivesError](src/resources/archives.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archives.listArchives(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Archives.ListArchivesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateArchive(request: Archives.UpdateArchiveRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Archives.UpdateArchiveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified archive.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.archives.updateArchive({ xAmzTarget: XAmzTargetUpdateArchive.AwsEventsUpdateArchive });
} catch (err) {
  // TODO: Handle 'err' of type Archives.UpdateArchiveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archives
  .updateArchive({ xAmzTarget: XAmzTargetUpdateArchive.AwsEventsUpdateArchive })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateArchive](src/models/xamz-target-update-archive.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archives.updateArchive(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Archives.UpdateArchiveError](src/resources/archives.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archives.updateArchive(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Archives.UpdateArchiveError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ConnectionApi

> Source: [ConnectionApi](src/resources/connection-api.ts)

<details>
<summary><code>createConnection(request: ConnectionApi.CreateConnectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ConnectionApi.CreateConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a connection. A connection defines the authorization type and credentials to use for authorization with an API destination HTTP endpoint. For more information, see Connections for endpoint targets in the Amazon EventBridge User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.connectionApi.createConnection({
    xAmzTarget: XAmzTargetAmazonEventBridgeConnectionApi.AwsEventsCreateConnection,
  });
} catch (err) {
  // TODO: Handle 'err' of type ConnectionApi.CreateConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectionApi
  .createConnection({ xAmzTarget: XAmzTargetAmazonEventBridgeConnectionApi.AwsEventsCreateConnection })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEventBridgeConnectionApi](src/models/xamz-target-amazon-event-bridge-connection-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectionApi.createConnection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ConnectionApi.CreateConnectionError](src/resources/connection-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectionApi.createConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ConnectionApi.CreateConnectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConnection(request: ConnectionApi.DeleteConnectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ConnectionApi.DeleteConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a connection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.connectionApi.deleteConnection({
    xAmzTarget: XAmzTargetDeleteConnection.AwsEventsDeleteConnection,
  });
} catch (err) {
  // TODO: Handle 'err' of type ConnectionApi.DeleteConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectionApi
  .deleteConnection({ xAmzTarget: XAmzTargetDeleteConnection.AwsEventsDeleteConnection })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteConnection](src/models/xamz-target-delete-connection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectionApi.deleteConnection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ConnectionApi.DeleteConnectionError](src/resources/connection-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectionApi.deleteConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ConnectionApi.DeleteConnectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConnection(request: ConnectionApi.DescribeConnectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ConnectionApi.DescribeConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about a connection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.connectionApi.describeConnection({
    xAmzTarget: XAmzTargetDescribeConnection.AwsEventsDescribeConnection,
  });
} catch (err) {
  // TODO: Handle 'err' of type ConnectionApi.DescribeConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectionApi
  .describeConnection({ xAmzTarget: XAmzTargetDescribeConnection.AwsEventsDescribeConnection })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConnection](src/models/xamz-target-describe-connection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectionApi.describeConnection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ConnectionApi.DescribeConnectionError](src/resources/connection-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectionApi.describeConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ConnectionApi.DescribeConnectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConnections(request: ConnectionApi.ListConnectionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ConnectionApi.ListConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of connections from the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.connectionApi.listConnections({
    xAmzTarget: XAmzTargetListConnections.AwsEventsListConnections,
  });
} catch (err) {
  // TODO: Handle 'err' of type ConnectionApi.ListConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectionApi
  .listConnections({ xAmzTarget: XAmzTargetListConnections.AwsEventsListConnections })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListConnections](src/models/xamz-target-list-connections.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectionApi.listConnections(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ConnectionApi.ListConnectionsError](src/resources/connection-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectionApi.listConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ConnectionApi.ListConnectionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnection(request: ConnectionApi.UpdateConnectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ConnectionApi.UpdateConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates settings for a connection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.connectionApi.updateConnection({
    xAmzTarget: XAmzTargetUpdateConnection.AwsEventsUpdateConnection,
  });
} catch (err) {
  // TODO: Handle 'err' of type ConnectionApi.UpdateConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectionApi
  .updateConnection({ xAmzTarget: XAmzTargetUpdateConnection.AwsEventsUpdateConnection })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateConnection](src/models/xamz-target-update-connection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectionApi.updateConnection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ConnectionApi.UpdateConnectionError](src/resources/connection-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectionApi.updateConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ConnectionApi.UpdateConnectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EndpointApi

> Source: [EndpointApi](src/resources/endpoint-api.ts)

<details>
<summary><code>createEndpoint(request: EndpointApi.CreateEndpointRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EndpointApi.CreateEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a global endpoint. Global endpoints improve your application's availability by making it regional-fault tolerant. To do this, you define a primary and secondary Region with event buses in each Region. You also create a Amazon Route 53 health check that will tell EventBridge to route events to the secondary Region when an "unhealthy" state is encountered and events will be routed back to the primary Region when the health check reports a "healthy" state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.endpointApi.createEndpoint({
    xAmzTarget: XAmzTargetAmazonEventBridgeEndpointApi.AwsEventsCreateEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type EndpointApi.CreateEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpointApi
  .createEndpoint({ xAmzTarget: XAmzTargetAmazonEventBridgeEndpointApi.AwsEventsCreateEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEventBridgeEndpointApi](src/models/xamz-target-amazon-event-bridge-endpoint-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpointApi.createEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EndpointApi.CreateEndpointError](src/resources/endpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpointApi.createEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EndpointApi.CreateEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEndpoint(request: EndpointApi.DeleteEndpointRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EndpointApi.DeleteEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing global endpoint. For more information about global endpoints, see Making applications Regional-fault tolerant with global endpoints and event replication in the Amazon EventBridge User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.endpointApi.deleteEndpoint({ xAmzTarget: XAmzTargetDeleteEndpoint.AwsEventsDeleteEndpoint });
} catch (err) {
  // TODO: Handle 'err' of type EndpointApi.DeleteEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpointApi
  .deleteEndpoint({ xAmzTarget: XAmzTargetDeleteEndpoint.AwsEventsDeleteEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteEndpoint](src/models/xamz-target-delete-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpointApi.deleteEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EndpointApi.DeleteEndpointError](src/resources/endpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpointApi.deleteEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EndpointApi.DeleteEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEndpoint(request: EndpointApi.DescribeEndpointRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EndpointApi.DescribeEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the information about an existing global endpoint. For more information about global endpoints, see Making applications Regional-fault tolerant with global endpoints and event replication in the Amazon EventBridge User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.endpointApi.describeEndpoint({
    xAmzTarget: XAmzTargetDescribeEndpoint.AwsEventsDescribeEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type EndpointApi.DescribeEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpointApi
  .describeEndpoint({ xAmzTarget: XAmzTargetDescribeEndpoint.AwsEventsDescribeEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEndpoint](src/models/xamz-target-describe-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpointApi.describeEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EndpointApi.DescribeEndpointError](src/resources/endpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpointApi.describeEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EndpointApi.DescribeEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEndpoints(request: EndpointApi.ListEndpointsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EndpointApi.ListEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the global endpoints associated with this account. For more information about global endpoints, see Making applications Regional-fault tolerant with global endpoints and event replication in the Amazon EventBridge User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.endpointApi.listEndpoints({ xAmzTarget: XAmzTargetListEndpoints.AwsEventsListEndpoints });
} catch (err) {
  // TODO: Handle 'err' of type EndpointApi.ListEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpointApi
  .listEndpoints({ xAmzTarget: XAmzTargetListEndpoints.AwsEventsListEndpoints })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListEndpoints](src/models/xamz-target-list-endpoints.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpointApi.listEndpoints(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EndpointApi.ListEndpointsError](src/resources/endpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpointApi.listEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EndpointApi.ListEndpointsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEndpoint(request: EndpointApi.UpdateEndpointRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EndpointApi.UpdateEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing endpoint. For more information about global endpoints, see Making applications Regional-fault tolerant with global endpoints and event replication in the Amazon EventBridge User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.endpointApi.updateEndpoint({ xAmzTarget: XAmzTargetUpdateEndpoint.AwsEventsUpdateEndpoint });
} catch (err) {
  // TODO: Handle 'err' of type EndpointApi.UpdateEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpointApi
  .updateEndpoint({ xAmzTarget: XAmzTargetUpdateEndpoint.AwsEventsUpdateEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateEndpoint](src/models/xamz-target-update-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpointApi.updateEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EndpointApi.UpdateEndpointError](src/resources/endpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpointApi.updateEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EndpointApi.UpdateEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EventBusApi

> Source: [EventBusApi](src/resources/event-bus-api.ts)

<details>
<summary><code>createEventBus(request: EventBusApi.CreateEventBusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventBusApi.CreateEventBusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new event bus within your account. This can be a custom event bus which you can use to receive events from your custom applications and services, or it can be a partner event bus which can be matched to a partner event source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventBusApi.createEventBus({
    xAmzTarget: XAmzTargetAmazonEventBridgeEventBusApi.AwsEventsCreateEventBus,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventBusApi.CreateEventBusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventBusApi
  .createEventBus({ xAmzTarget: XAmzTargetAmazonEventBridgeEventBusApi.AwsEventsCreateEventBus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEventBridgeEventBusApi](src/models/xamz-target-amazon-event-bridge-event-bus-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventBusApi.createEventBus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventBusApi.CreateEventBusError](src/resources/event-bus-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventBusApi.createEventBus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventBusApi.CreateEventBusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEventBus(request: EventBusApi.DeleteEventBusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventBusApi.DeleteEventBusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified custom event bus or partner event bus. All rules associated with this event bus need to be deleted. You can't delete your account's default event bus.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventBusApi.deleteEventBus({ xAmzTarget: XAmzTargetDeleteEventBus.AwsEventsDeleteEventBus });
} catch (err) {
  // TODO: Handle 'err' of type EventBusApi.DeleteEventBusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventBusApi
  .deleteEventBus({ xAmzTarget: XAmzTargetDeleteEventBus.AwsEventsDeleteEventBus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteEventBus](src/models/xamz-target-delete-event-bus.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventBusApi.deleteEventBus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventBusApi.DeleteEventBusError](src/resources/event-bus-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventBusApi.deleteEventBus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventBusApi.DeleteEventBusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventBus(request: EventBusApi.DescribeEventBusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventBusApi.DescribeEventBusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays details about an event bus in your account. This can include the external Amazon Web Services accounts that are permitted to write events to your default event bus, and the associated policy. For custom event buses and partner event buses, it displays the name, ARN, policy, state, and creation time. To enable your account to receive events from other accounts on its default event bus, use PutPermission. For more information about partner event buses, see CreateEventBus.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventBusApi.describeEventBus({
    xAmzTarget: XAmzTargetDescribeEventBus.AwsEventsDescribeEventBus,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventBusApi.DescribeEventBusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventBusApi
  .describeEventBus({ xAmzTarget: XAmzTargetDescribeEventBus.AwsEventsDescribeEventBus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEventBus](src/models/xamz-target-describe-event-bus.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventBusApi.describeEventBus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventBusApi.DescribeEventBusError](src/resources/event-bus-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventBusApi.describeEventBus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventBusApi.DescribeEventBusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEventBus(request: EventBusApi.UpdateEventBusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventBusApi.UpdateEventBusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified event bus.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventBusApi.updateEventBus({ xAmzTarget: XAmzTargetUpdateEventBus.AwsEventsUpdateEventBus });
} catch (err) {
  // TODO: Handle 'err' of type EventBusApi.UpdateEventBusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventBusApi
  .updateEventBus({ xAmzTarget: XAmzTargetUpdateEventBus.AwsEventsUpdateEventBus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateEventBus](src/models/xamz-target-update-event-bus.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventBusApi.updateEventBus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventBusApi.UpdateEventBusError](src/resources/event-bus-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventBusApi.updateEventBus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventBusApi.UpdateEventBusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EventBuses

> Source: [EventBuses](src/resources/event-buses.ts)

<details>
<summary><code>createEventBus2(request: EventBuses.CreateEventBus2Request, options?: RequestOptions): ApiPromise&lt;undefined, EventBuses.CreateEventBus2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new event bus within your account. This can be a custom event bus which you can use to receive events from your custom applications and services, or it can be a partner event bus which can be matched to a partner event source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventBuses.createEventBus2({ xAmzTarget: XAmzTargetCreateEventBus.AwsEventsCreateEventBus });
} catch (err) {
  // TODO: Handle 'err' of type EventBuses.CreateEventBus2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventBuses
  .createEventBus2({ xAmzTarget: XAmzTargetCreateEventBus.AwsEventsCreateEventBus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateEventBus](src/models/xamz-target-create-event-bus.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventBuses.createEventBus2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventBuses.CreateEventBus2Error](src/resources/event-buses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventBuses.createEventBus2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventBuses.CreateEventBus2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEventBus2(request: EventBuses.DeleteEventBus2Request, options?: RequestOptions): ApiPromise&lt;undefined, EventBuses.DeleteEventBus2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified custom event bus or partner event bus. All rules associated with this event bus need to be deleted. You can't delete your account's default event bus.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventBuses.deleteEventBus2({ xAmzTarget: XAmzTargetDeleteEventBus.AwsEventsDeleteEventBus });
} catch (err) {
  // TODO: Handle 'err' of type EventBuses.DeleteEventBus2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventBuses
  .deleteEventBus2({ xAmzTarget: XAmzTargetDeleteEventBus.AwsEventsDeleteEventBus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteEventBus](src/models/xamz-target-delete-event-bus.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventBuses.deleteEventBus2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventBuses.DeleteEventBus2Error](src/resources/event-buses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventBuses.deleteEventBus2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventBuses.DeleteEventBus2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventBus2(request: EventBuses.DescribeEventBus2Request, options?: RequestOptions): ApiPromise&lt;undefined, EventBuses.DescribeEventBus2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays details about an event bus in your account. This can include the external Amazon Web Services accounts that are permitted to write events to your default event bus, and the associated policy. For custom event buses and partner event buses, it displays the name, ARN, policy, state, and creation time. To enable your account to receive events from other accounts on its default event bus, use PutPermission. For more information about partner event buses, see CreateEventBus.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventBuses.describeEventBus2({
    xAmzTarget: XAmzTargetDescribeEventBus.AwsEventsDescribeEventBus,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventBuses.DescribeEventBus2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventBuses
  .describeEventBus2({ xAmzTarget: XAmzTargetDescribeEventBus.AwsEventsDescribeEventBus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEventBus](src/models/xamz-target-describe-event-bus.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventBuses.describeEventBus2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventBuses.DescribeEventBus2Error](src/resources/event-buses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventBuses.describeEventBus2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventBuses.DescribeEventBus2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventBuses(request: EventBuses.ListEventBusesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventBuses.ListEventBusesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the event buses in your account, including the default event bus, custom event buses, and partner event buses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventBuses.listEventBuses({
    xAmzTarget: XAmzTargetAmazonEventBridgeEventBusesApi.AwsEventsListEventBuses,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventBuses.ListEventBusesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventBuses
  .listEventBuses({ xAmzTarget: XAmzTargetAmazonEventBridgeEventBusesApi.AwsEventsListEventBuses })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEventBridgeEventBusesApi](src/models/xamz-target-amazon-event-bridge-event-buses-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventBuses.listEventBuses(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventBuses.ListEventBusesError](src/resources/event-buses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventBuses.listEventBuses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventBuses.ListEventBusesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Events

> Source: [Events](src/resources/events.ts)

<details>
<summary><code>putEvents(request: Events.PutEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Events.PutEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends custom events to Amazon EventBridge so that they can be matched to rules. You can batch multiple event entries into one request for efficiency. However, the total entry size must be less than 1MB. You can calculate the entry size before you send the events. For more information, see Calculating PutEvents event entry size in the Amazon EventBridge User Guide . PutEvents accepts the data in JSON format. For the JSON number (integer) data type, the constraints are: a minimum value of -9,223,372,036,854,775,808 and a maximum value of 9,223,372,036,854,775,807. PutEvents will only process nested JSON up to 1000 levels deep.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.events.putEvents({ xAmzTarget: XAmzTargetAmazonEventBridgeEventsApi.AwsEventsPutEvents });
} catch (err) {
  // TODO: Handle 'err' of type Events.PutEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events
  .putEvents({ xAmzTarget: XAmzTargetAmazonEventBridgeEventsApi.AwsEventsPutEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEventBridgeEventsApi](src/models/xamz-target-amazon-event-bridge-events-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.putEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Events.PutEventsError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.putEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Events.PutEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>activateEventSource(request: Operations.ActivateEventSourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ActivateEventSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activates a partner event source that has been deactivated. Once activated, your matching event bus will start receiving events from the event source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.activateEventSource({
    xAmzTarget: XAmzTargetAmazonEventBridgeOperationsApi.AwsEventsActivateEventSource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ActivateEventSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .activateEventSource({ xAmzTarget: XAmzTargetAmazonEventBridgeOperationsApi.AwsEventsActivateEventSource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEventBridgeOperationsApi](src/models/xamz-target-amazon-event-bridge-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.activateEventSource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ActivateEventSourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.activateEventSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ActivateEventSourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deactivateEventSource(request: Operations.DeactivateEventSourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeactivateEventSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can use this operation to temporarily stop receiving events from the specified partner event source. The matching event bus is not deleted. When you deactivate a partner event source, the source goes into PENDING state. If it remains in PENDING state for more than two weeks, it is deleted. To activate a deactivated partner event source, use ActivateEventSource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deactivateEventSource({
    xAmzTarget: XAmzTargetDeactivateEventSource.AwsEventsDeactivateEventSource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeactivateEventSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deactivateEventSource({ xAmzTarget: XAmzTargetDeactivateEventSource.AwsEventsDeactivateEventSource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeactivateEventSource](src/models/xamz-target-deactivate-event-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deactivateEventSource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeactivateEventSourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deactivateEventSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeactivateEventSourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deauthorizeConnection(request: Operations.DeauthorizeConnectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeauthorizeConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes all authorization parameters from the connection. This lets you remove the secret from the connection so you can reuse it without having to create a new connection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deauthorizeConnection({
    xAmzTarget: XAmzTargetDeauthorizeConnection.AwsEventsDeauthorizeConnection,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeauthorizeConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deauthorizeConnection({ xAmzTarget: XAmzTargetDeauthorizeConnection.AwsEventsDeauthorizeConnection })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeauthorizeConnection](src/models/xamz-target-deauthorize-connection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deauthorizeConnection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeauthorizeConnectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deauthorizeConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeauthorizeConnectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventSource(request: Operations.DescribeEventSourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeEventSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation lists details about a partner event source that is shared with your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEventSource({
    xAmzTarget: XAmzTargetDescribeEventSource.AwsEventsDescribeEventSource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeEventSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeEventSource({ xAmzTarget: XAmzTargetDescribeEventSource.AwsEventsDescribeEventSource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEventSource](src/models/xamz-target-describe-event-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEventSource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeEventSourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeEventSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeEventSourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventSources(request: Operations.ListEventSourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListEventSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can use this to see all the partner event sources that have been shared with your Amazon Web Services account. For more information about partner event sources, see CreateEventBus.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listEventSources({
    xAmzTarget: XAmzTargetListEventSources.AwsEventsListEventSources,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEventSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listEventSources({ xAmzTarget: XAmzTargetListEventSources.AwsEventsListEventSources })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListEventSources](src/models/xamz-target-list-event-sources.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEventSources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListEventSourcesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEventSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListEventSourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPartnerEventSourceAccounts(request: Operations.ListPartnerEventSourceAccountsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListPartnerEventSourceAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

An SaaS partner can use this operation to display the Amazon Web Services account ID that a particular partner event source name is associated with. This operation is not used by Amazon Web Services customers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listPartnerEventSourceAccounts({
    xAmzTarget: XAmzTargetListPartnerEventSourceAccounts.AwsEventsListPartnerEventSourceAccounts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPartnerEventSourceAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listPartnerEventSourceAccounts({
    xAmzTarget: XAmzTargetListPartnerEventSourceAccounts.AwsEventsListPartnerEventSourceAccounts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPartnerEventSourceAccounts](src/models/xamz-target-list-partner-event-source-accounts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPartnerEventSourceAccounts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListPartnerEventSourceAccountsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPartnerEventSourceAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListPartnerEventSourceAccountsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRuleNamesByTarget(request: Operations.ListRuleNamesByTargetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListRuleNamesByTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the rules for the specified target. You can see which of the rules in Amazon EventBridge can invoke a specific target in your account. The maximum number of results per page for requests is 100.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listRuleNamesByTarget({
    xAmzTarget: XAmzTargetListRuleNamesByTarget.AwsEventsListRuleNamesByTarget,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRuleNamesByTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRuleNamesByTarget({ xAmzTarget: XAmzTargetListRuleNamesByTarget.AwsEventsListRuleNamesByTarget })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRuleNamesByTarget](src/models/xamz-target-list-rule-names-by-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRuleNamesByTarget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListRuleNamesByTargetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRuleNamesByTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListRuleNamesByTargetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the tags associated with an EventBridge resource. In EventBridge, rules and event buses can be tagged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AwsEventsListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource({ xAmzTarget: XAmzTargetListTagsForResource.AwsEventsListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putPartnerEvents(request: Operations.PutPartnerEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutPartnerEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is used by SaaS partners to write events to a customer's partner event bus. Amazon Web Services customers do not use this operation. For information on calculating event batch size, see Calculating EventBridge PutEvents event entry size in the EventBridge User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putPartnerEvents({
    xAmzTarget: XAmzTargetPutPartnerEvents.AwsEventsPutPartnerEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutPartnerEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putPartnerEvents({ xAmzTarget: XAmzTargetPutPartnerEvents.AwsEventsPutPartnerEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutPartnerEvents](src/models/xamz-target-put-partner-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putPartnerEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutPartnerEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putPartnerEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutPartnerEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putPermission(request: Operations.PutPermissionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutPermissionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Running PutPermission permits the specified Amazon Web Services account or Amazon Web Services organization to put events to the specified event bus. Amazon EventBridge rules in your account are triggered by these events arriving to an event bus in your account. For another account to send events to your account, that external account must have an EventBridge rule with your account's event bus as a target. To enable multiple Amazon Web Services accounts to put events to your event bus, run PutPermission once for each of these accounts. Or, if all the accounts are members of the same Amazon Web Services organization, you can run PutPermission once specifying Principal as "*" and specifying the Amazon Web Services organization ID in Condition, to grant permissions to all accounts in that organization. If you grant permissions using an organization, then accounts in that organization must specify a RoleArn with proper permissions when they use PutTarget to add your account's event bus as a target. For more information, see Sending and Receiving Events Between Amazon Web Services Accounts in the Amazon EventBridge User Guide. The permission policy on the event bus cannot exceed 10 KB i

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putPermission({ xAmzTarget: XAmzTargetPutPermission.AwsEventsPutPermission });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutPermissionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putPermission({ xAmzTarget: XAmzTargetPutPermission.AwsEventsPutPermission })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutPermission](src/models/xamz-target-put-permission.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putPermission(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutPermissionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putPermission(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutPermissionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removePermission(request: Operations.RemovePermissionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RemovePermissionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes the permission of another Amazon Web Services account to be able to put events to the specified event bus. Specify the account to revoke by the StatementId value that you associated with the account when you granted it permission with PutPermission. You can find the StatementId by using DescribeEventBus.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.removePermission({
    xAmzTarget: XAmzTargetRemovePermission.AwsEventsRemovePermission,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemovePermissionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removePermission({ xAmzTarget: XAmzTargetRemovePermission.AwsEventsRemovePermission })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemovePermission](src/models/xamz-target-remove-permission.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removePermission(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RemovePermissionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removePermission(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RemovePermissionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns one or more tags (key-value pairs) to the specified EventBridge resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In EventBridge, rules and event buses can be tagged. Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters. You can use the TagResource action with a resource that already has tags. If you specify a new tag key, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag. You can associate as many as 50 tags with a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({ xAmzTarget: XAmzTargetTagResource.AwsEventsTagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.AwsEventsTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testEventPattern(request: Operations.TestEventPatternRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TestEventPatternError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tests whether the specified event pattern matches the provided event. Most services in Amazon Web Services treat : or / as the same character in Amazon Resource Names (ARNs). However, EventBridge uses an exact match in event patterns and rules. Be sure to use the correct ARN characters when creating event patterns so that they match the ARN syntax in the event you want to match.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.testEventPattern({
    xAmzTarget: XAmzTargetTestEventPattern.AwsEventsTestEventPattern,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TestEventPatternError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .testEventPattern({ xAmzTarget: XAmzTargetTestEventPattern.AwsEventsTestEventPattern })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTestEventPattern](src/models/xamz-target-test-event-pattern.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.testEventPattern(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TestEventPatternError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.testEventPattern(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TestEventPatternError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from the specified EventBridge resource. In Amazon EventBridge, rules and event buses can be tagged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({ xAmzTarget: XAmzTargetUntagResource.AwsEventsUntagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.AwsEventsUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PartnerEventSourceApi

> Source: [PartnerEventSourceApi](src/resources/partner-event-source-api.ts)

<details>
<summary><code>createPartnerEventSource(request: PartnerEventSourceApi.CreatePartnerEventSourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PartnerEventSourceApi.CreatePartnerEventSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Called by an SaaS partner to create a partner event source. This operation is not used by Amazon Web Services customers. Each partner event source can be used by one Amazon Web Services account to create a matching partner event bus in that Amazon Web Services account. A SaaS partner must create one partner event source for each Amazon Web Services account that wants to receive those event types. A partner event source creates events based on resources within the SaaS partner's service or application. An Amazon Web Services account that creates a partner event bus that matches the partner event source can use that event bus to receive events from the partner, and then process them using Amazon Web Services Events rules and targets. Partner event source names follow this format: partner_name/event_namespace/event_name partner_name is determined during partner registration, and identifies the partner to Amazon Web Services customers. event_namespace is determined by the partner, and is a way for the partner to categorize their events. event_name is determined by the partner, and should uniquely identify an event-generating resource within the partner system. The event_name must be un

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.partnerEventSourceApi.createPartnerEventSource({
    xAmzTarget: XAmzTargetAmazonEventBridgePartnerEventSourceApi.AwsEventsCreatePartnerEventSource,
  });
} catch (err) {
  // TODO: Handle 'err' of type PartnerEventSourceApi.CreatePartnerEventSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partnerEventSourceApi
  .createPartnerEventSource({
    xAmzTarget: XAmzTargetAmazonEventBridgePartnerEventSourceApi.AwsEventsCreatePartnerEventSource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEventBridgePartnerEventSourceApi](src/models/xamz-target-amazon-event-bridge-partner-event-source-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partnerEventSourceApi.createPartnerEventSource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PartnerEventSourceApi.CreatePartnerEventSourceError](src/resources/partner-event-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partnerEventSourceApi.createPartnerEventSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PartnerEventSourceApi.CreatePartnerEventSourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePartnerEventSource(request: PartnerEventSourceApi.DeletePartnerEventSourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PartnerEventSourceApi.DeletePartnerEventSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation is used by SaaS partners to delete a partner event source. This operation is not used by Amazon Web Services customers. When you delete an event source, the status of the corresponding partner event bus in the Amazon Web Services customer account becomes DELETED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.partnerEventSourceApi.deletePartnerEventSource({
    xAmzTarget: XAmzTargetDeletePartnerEventSource.AwsEventsDeletePartnerEventSource,
  });
} catch (err) {
  // TODO: Handle 'err' of type PartnerEventSourceApi.DeletePartnerEventSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partnerEventSourceApi
  .deletePartnerEventSource({
    xAmzTarget: XAmzTargetDeletePartnerEventSource.AwsEventsDeletePartnerEventSource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeletePartnerEventSource](src/models/xamz-target-delete-partner-event-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partnerEventSourceApi.deletePartnerEventSource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PartnerEventSourceApi.DeletePartnerEventSourceError](src/resources/partner-event-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partnerEventSourceApi.deletePartnerEventSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PartnerEventSourceApi.DeletePartnerEventSourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePartnerEventSource(request: PartnerEventSourceApi.DescribePartnerEventSourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PartnerEventSourceApi.DescribePartnerEventSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

An SaaS partner can use this operation to list details about a partner event source that they have created. Amazon Web Services customers do not use this operation. Instead, Amazon Web Services customers can use DescribeEventSource to see details about a partner event source that is shared with them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.partnerEventSourceApi.describePartnerEventSource({
    xAmzTarget: XAmzTargetDescribePartnerEventSource.AwsEventsDescribePartnerEventSource,
  });
} catch (err) {
  // TODO: Handle 'err' of type PartnerEventSourceApi.DescribePartnerEventSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partnerEventSourceApi
  .describePartnerEventSource({
    xAmzTarget: XAmzTargetDescribePartnerEventSource.AwsEventsDescribePartnerEventSource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePartnerEventSource](src/models/xamz-target-describe-partner-event-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partnerEventSourceApi.describePartnerEventSource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PartnerEventSourceApi.DescribePartnerEventSourceError](src/resources/partner-event-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partnerEventSourceApi.describePartnerEventSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PartnerEventSourceApi.DescribePartnerEventSourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPartnerEventSources(request: PartnerEventSourceApi.ListPartnerEventSourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PartnerEventSourceApi.ListPartnerEventSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

An SaaS partner can use this operation to list all the partner event source names that they have created. This operation is not used by Amazon Web Services customers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.partnerEventSourceApi.listPartnerEventSources({
    xAmzTarget: XAmzTargetListPartnerEventSources.AwsEventsListPartnerEventSources,
  });
} catch (err) {
  // TODO: Handle 'err' of type PartnerEventSourceApi.ListPartnerEventSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partnerEventSourceApi
  .listPartnerEventSources({ xAmzTarget: XAmzTargetListPartnerEventSources.AwsEventsListPartnerEventSources })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPartnerEventSources](src/models/xamz-target-list-partner-event-sources.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partnerEventSourceApi.listPartnerEventSources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PartnerEventSourceApi.ListPartnerEventSourcesError](src/resources/partner-event-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partnerEventSourceApi.listPartnerEventSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PartnerEventSourceApi.ListPartnerEventSourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ReplayApi

> Source: [ReplayApi](src/resources/replay-api.ts)

<details>
<summary><code>cancelReplay(request: ReplayApi.CancelReplayRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ReplayApi.CancelReplayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the specified replay.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replayApi.cancelReplay({
    xAmzTarget: XAmzTargetAmazonEventBridgeReplayApi.AwsEventsCancelReplay,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplayApi.CancelReplayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replayApi
  .cancelReplay({ xAmzTarget: XAmzTargetAmazonEventBridgeReplayApi.AwsEventsCancelReplay })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEventBridgeReplayApi](src/models/xamz-target-amazon-event-bridge-replay-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replayApi.cancelReplay(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplayApi.CancelReplayError](src/resources/replay-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replayApi.cancelReplay(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplayApi.CancelReplayError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplay(request: ReplayApi.DescribeReplayRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ReplayApi.DescribeReplayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about a replay. Use DescribeReplay to determine the progress of a running replay. A replay processes events to replay based on the time in the event, and replays them using 1 minute intervals. If you use StartReplay and specify an EventStartTime and an EventEndTime that covers a 20 minute time range, the events are replayed from the first minute of that 20 minute range first. Then the events from the second minute are replayed. You can use DescribeReplay to determine the progress of a replay. The value returned for EventLastReplayedTime indicates the time within the specified time range associated with the last event replayed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replayApi.describeReplay({ xAmzTarget: XAmzTargetDescribeReplay.AwsEventsDescribeReplay });
} catch (err) {
  // TODO: Handle 'err' of type ReplayApi.DescribeReplayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replayApi
  .describeReplay({ xAmzTarget: XAmzTargetDescribeReplay.AwsEventsDescribeReplay })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplay](src/models/xamz-target-describe-replay.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replayApi.describeReplay(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplayApi.DescribeReplayError](src/resources/replay-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replayApi.describeReplay(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplayApi.DescribeReplayError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReplays(request: ReplayApi.ListReplaysRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ReplayApi.ListReplaysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your replays. You can either list all the replays or you can provide a prefix to match to the replay names. Filter parameters are exclusive.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replayApi.listReplays({ xAmzTarget: XAmzTargetListReplays.AwsEventsListReplays });
} catch (err) {
  // TODO: Handle 'err' of type ReplayApi.ListReplaysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replayApi
  .listReplays({ xAmzTarget: XAmzTargetListReplays.AwsEventsListReplays })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListReplays](src/models/xamz-target-list-replays.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replayApi.listReplays(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplayApi.ListReplaysError](src/resources/replay-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replayApi.listReplays(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplayApi.ListReplaysError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReplay(request: ReplayApi.StartReplayRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ReplayApi.StartReplayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the specified replay. Events are not necessarily replayed in the exact same order that they were added to the archive. A replay processes events to replay based on the time in the event, and replays them using 1 minute intervals. If you specify an EventStartTime and an EventEndTime that covers a 20 minute time range, the events are replayed from the first minute of that 20 minute range first. Then the events from the second minute are replayed. You can use DescribeReplay to determine the progress of a replay. The value returned for EventLastReplayedTime indicates the time within the specified time range associated with the last event replayed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replayApi.startReplay({ xAmzTarget: XAmzTargetStartReplay.AwsEventsStartReplay });
} catch (err) {
  // TODO: Handle 'err' of type ReplayApi.StartReplayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replayApi
  .startReplay({ xAmzTarget: XAmzTargetStartReplay.AwsEventsStartReplay })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartReplay](src/models/xamz-target-start-replay.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replayApi.startReplay(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplayApi.StartReplayError](src/resources/replay-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replayApi.startReplay(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplayApi.StartReplayError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Rules

> Source: [Rules](src/resources/rules.ts)

<details>
<summary><code>deleteRule(request: Rules.DeleteRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Rules.DeleteRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified rule. Before you can delete the rule, you must remove all targets, using RemoveTargets. When you delete a rule, incoming events might continue to match to the deleted rule. Allow a short period of time for changes to take effect. If you call delete rule multiple times for the same rule, all calls will succeed. When you call delete rule for a non-existent custom eventbus, ResourceNotFoundException is returned. Managed rules are rules created and managed by another Amazon Web Services service on your behalf. These rules are created by those other Amazon Web Services services to support functionality in those services. You can delete these rules using the Force option, but you should do so only if you are sure the other service is not still using that rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.deleteRule({ xAmzTarget: XAmzTargetAmazonEventBridgeRulesApi.AwsEventsDeleteRule });
} catch (err) {
  // TODO: Handle 'err' of type Rules.DeleteRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .deleteRule({ xAmzTarget: XAmzTargetAmazonEventBridgeRulesApi.AwsEventsDeleteRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEventBridgeRulesApi](src/models/xamz-target-amazon-event-bridge-rules-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.deleteRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.DeleteRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.deleteRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.DeleteRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRule(request: Rules.DescribeRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Rules.DescribeRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified rule. DescribeRule does not list the targets of a rule. To see the targets associated with a rule, use ListTargetsByRule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.describeRule({ xAmzTarget: XAmzTargetDescribeRule.AwsEventsDescribeRule });
} catch (err) {
  // TODO: Handle 'err' of type Rules.DescribeRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .describeRule({ xAmzTarget: XAmzTargetDescribeRule.AwsEventsDescribeRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRule](src/models/xamz-target-describe-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.describeRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.DescribeRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.describeRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.DescribeRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableRule(request: Rules.DisableRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Rules.DisableRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables the specified rule. A disabled rule won't match any events, and won't self-trigger if it has a schedule expression. When you disable a rule, incoming events might continue to match to the disabled rule. Allow a short period of time for changes to take effect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.disableRule({ xAmzTarget: XAmzTargetDisableRule.AwsEventsDisableRule });
} catch (err) {
  // TODO: Handle 'err' of type Rules.DisableRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .disableRule({ xAmzTarget: XAmzTargetDisableRule.AwsEventsDisableRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableRule](src/models/xamz-target-disable-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.disableRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.DisableRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.disableRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.DisableRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableRule(request: Rules.EnableRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Rules.EnableRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the specified rule. If the rule does not exist, the operation fails. When you enable a rule, incoming events might not immediately start matching to a newly enabled rule. Allow a short period of time for changes to take effect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.enableRule({ xAmzTarget: XAmzTargetEnableRule.AwsEventsEnableRule });
} catch (err) {
  // TODO: Handle 'err' of type Rules.EnableRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .enableRule({ xAmzTarget: XAmzTargetEnableRule.AwsEventsEnableRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableRule](src/models/xamz-target-enable-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.enableRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.EnableRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.enableRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.EnableRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRules(request: Rules.ListRulesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Rules.ListRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your Amazon EventBridge rules. You can either list all the rules or you can provide a prefix to match to the rule names. The maximum number of results per page for requests is 100. ListRules does not list the targets of a rule. To see the targets associated with a rule, use ListTargetsByRule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.listRules({ xAmzTarget: XAmzTargetListRules.AwsEventsListRules });
} catch (err) {
  // TODO: Handle 'err' of type Rules.ListRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .listRules({ xAmzTarget: XAmzTargetListRules.AwsEventsListRules })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRules](src/models/xamz-target-list-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.listRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.ListRulesError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.listRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.ListRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRule(request: Rules.PutRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Rules.PutRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the specified rule. Rules are enabled by default, or based on value of the state. You can disable a rule using DisableRule. A single rule watches for events from a single event bus. Events generated by Amazon Web Services services go to your account's default event bus. Events generated by SaaS partner services or applications go to the matching partner event bus. If you have custom applications or services, you can specify whether their events go to your default event bus or a custom event bus that you have created. For more information, see CreateEventBus. If you are updating an existing rule, the rule is replaced with what you specify in this PutRule command. If you omit arguments in PutRule, the old values for those arguments are not kept. Instead, they are replaced with null values. When you create or update a rule, incoming events might not immediately start matching to new or updated rules. Allow a short period of time for changes to take effect. A rule must contain at least an EventPattern or ScheduleExpression. Rules with EventPatterns are triggered when a matching event is observed. Rules with ScheduleExpressions self-trigger based on the given schedule

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.putRule({ xAmzTarget: XAmzTargetPutRule.AwsEventsPutRule });
} catch (err) {
  // TODO: Handle 'err' of type Rules.PutRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules.putRule({ xAmzTarget: XAmzTargetPutRule.AwsEventsPutRule }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRule](src/models/xamz-target-put-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.putRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.PutRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.putRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.PutRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Targets

> Source: [Targets](src/resources/targets.ts)

<details>
<summary><code>listTargetsByRule(request: Targets.ListTargetsByRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Targets.ListTargetsByRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the targets assigned to the specified rule. The maximum number of results per page for requests is 100.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targets.listTargetsByRule({
    xAmzTarget: XAmzTargetAmazonEventBridgeTargetsApi.AwsEventsListTargetsByRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type Targets.ListTargetsByRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targets
  .listTargetsByRule({ xAmzTarget: XAmzTargetAmazonEventBridgeTargetsApi.AwsEventsListTargetsByRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEventBridgeTargetsApi](src/models/xamz-target-amazon-event-bridge-targets-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targets.listTargetsByRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Targets.ListTargetsByRuleError](src/resources/targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targets.listTargetsByRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Targets.ListTargetsByRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putTargets(request: Targets.PutTargetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Targets.PutTargetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified targets to the specified rule, or updates the targets if they are already associated with the rule. Targets are the resources that are invoked when a rule is triggered. The maximum number of entries per request is 10. Each rule can have up to five (5) targets associated with it at one time. For a list of services you can configure as targets for events, see EventBridge targets in the Amazon EventBridge User Guide . Creating rules with built-in targets is supported only in the Amazon Web Services Management Console. The built-in targets are: Amazon EBS CreateSnapshot API call Amazon EC2 RebootInstances API call Amazon EC2 StopInstances API call Amazon EC2 TerminateInstances API call For some target types, PutTargets provides target-specific parameters. If the target is a Kinesis data stream, you can optionally specify which shard the event goes to by using the KinesisParameters argument. To invoke a command on multiple EC2 instances with one rule, you can use the RunCommandParameters field. To be able to make API calls against the resources that you own, Amazon EventBridge needs the appropriate permissions: For Lambda and Amazon SNS resources, EventBridge relies o

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targets.putTargets({ xAmzTarget: XAmzTargetPutTargets.AwsEventsPutTargets });
} catch (err) {
  // TODO: Handle 'err' of type Targets.PutTargetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targets
  .putTargets({ xAmzTarget: XAmzTargetPutTargets.AwsEventsPutTargets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutTargets](src/models/xamz-target-put-targets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targets.putTargets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Targets.PutTargetsError](src/resources/targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targets.putTargets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Targets.PutTargetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTargets(request: Targets.RemoveTargetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Targets.RemoveTargetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified targets from the specified rule. When the rule is triggered, those targets are no longer be invoked. A successful execution of RemoveTargets doesn't guarantee all targets are removed from the rule, it means that the target(s) listed in the request are removed. When you remove a target, when the associated rule triggers, removed targets might continue to be invoked. Allow a short period of time for changes to take effect. This action can partially fail if too many requests are made at the same time. If that happens, FailedEntryCount is non-zero in the response and each entry in FailedEntries provides the ID of the failed target and the error code. The maximum number of entries per request is 10.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targets.removeTargets({ xAmzTarget: XAmzTargetRemoveTargets.AwsEventsRemoveTargets });
} catch (err) {
  // TODO: Handle 'err' of type Targets.RemoveTargetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targets
  .removeTargets({ xAmzTarget: XAmzTargetRemoveTargets.AwsEventsRemoveTargets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveTargets](src/models/xamz-target-remove-targets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targets.removeTargets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Targets.RemoveTargetsError](src/resources/targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targets.removeTargets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Targets.RemoveTargetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

