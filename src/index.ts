export { AmazonEventbridgeClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { ApiDestinationApi } from "./resources/api-destination-api.js";
export { Archives } from "./resources/archives.js";
export { ConnectionApi } from "./resources/connection-api.js";
export { EndpointApi } from "./resources/endpoint-api.js";
export { EventBusApi } from "./resources/event-bus-api.js";
export { EventBuses } from "./resources/event-buses.js";
export { Events } from "./resources/events.js";
export { Operations } from "./resources/operations.js";
export { PartnerEventSourceApi } from "./resources/partner-event-source-api.js";
export { ReplayApi } from "./resources/replay-api.js";
export { Rules } from "./resources/rules.js";
export { Targets } from "./resources/targets.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export {
  activateEventSourceRequestSchema,
  type ActivateEventSourceRequest,
} from "./models/activate-event-source-request.js";
export { apiDestinationSchema, type ApiDestination } from "./models/api-destination.js";
export { ApiDestinationState, apiDestinationStateSchema } from "./models/api-destination-state.js";
export {
  ApiDestinationStateCreateApiDestinationResponse,
  apiDestinationStateCreateApiDestinationResponseSchema,
} from "./models/api-destination-state-create-api-destination-response.js";
export {
  ApiDestinationStateDescribeApiDestinationResponse,
  apiDestinationStateDescribeApiDestinationResponseSchema,
} from "./models/api-destination-state-describe-api-destination-response.js";
export {
  ApiDestinationStateUpdateApiDestinationResponse,
  apiDestinationStateUpdateApiDestinationResponseSchema,
} from "./models/api-destination-state-update-api-destination-response.js";
export { appSyncParametersSchema, type AppSyncParameters } from "./models/app-sync-parameters.js";
export { archiveSchema, type Archive } from "./models/archive.js";
export { AssignPublicIp, assignPublicIpSchema } from "./models/assign-public-ip.js";
export { AuthorizationType, authorizationTypeSchema } from "./models/authorization-type.js";
export {
  AuthorizationTypeCreateConnectionRequest,
  authorizationTypeCreateConnectionRequestSchema,
} from "./models/authorization-type-create-connection-request.js";
export {
  AuthorizationTypeDescribeConnectionResponse,
  authorizationTypeDescribeConnectionResponseSchema,
} from "./models/authorization-type-describe-connection-response.js";
export {
  AuthorizationTypeUpdateConnectionRequest,
  authorizationTypeUpdateConnectionRequestSchema,
} from "./models/authorization-type-update-connection-request.js";
export { awsVpcConfigurationSchema, type AwsVpcConfiguration } from "./models/aws-vpc-configuration.js";
export { batchArrayPropertiesSchema, type BatchArrayProperties } from "./models/batch-array-properties.js";
export { batchParametersSchema, type BatchParameters } from "./models/batch-parameters.js";
export { batchRetryStrategySchema, type BatchRetryStrategy } from "./models/batch-retry-strategy.js";
export { cancelReplayRequestSchema, type CancelReplayRequest } from "./models/cancel-replay-request.js";
export { cancelReplayResponseSchema, type CancelReplayResponse } from "./models/cancel-replay-response.js";
export {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./models/capacity-provider-strategy-item.js";
export {
  concurrentModificationExceptionSchema,
  type ConcurrentModificationException,
} from "./models/concurrent-modification-exception.js";
export {
  concurrentModificationExceptionErrorSchema,
  type ConcurrentModificationExceptionError,
} from "./models/concurrent-modification-exception-error.js";
export { conditionSchema, type Condition } from "./models/condition.js";
export { connectionSchema, type Connection } from "./models/connection.js";
export {
  connectionApiKeyAuthResponseParametersSchema,
  type ConnectionApiKeyAuthResponseParameters,
} from "./models/connection-api-key-auth-response-parameters.js";
export {
  connectionAuthResponseParametersSchema,
  type ConnectionAuthResponseParameters,
} from "./models/connection-auth-response-parameters.js";
export {
  connectionBasicAuthResponseParametersSchema,
  type ConnectionBasicAuthResponseParameters,
} from "./models/connection-basic-auth-response-parameters.js";
export {
  connectionBodyParameterSchema,
  type ConnectionBodyParameter,
} from "./models/connection-body-parameter.js";
export {
  connectionHeaderParameterSchema,
  type ConnectionHeaderParameter,
} from "./models/connection-header-parameter.js";
export {
  connectionHttpParametersSchema,
  type ConnectionHttpParameters,
} from "./models/connection-http-parameters.js";
export {
  connectionOAuthClientResponseParametersSchema,
  type ConnectionOAuthClientResponseParameters,
} from "./models/connection-oauth-client-response-parameters.js";
export {
  connectionOAuthResponseParametersSchema,
  type ConnectionOAuthResponseParameters,
} from "./models/connection-oauth-response-parameters.js";
export {
  connectionQueryStringParameterSchema,
  type ConnectionQueryStringParameter,
} from "./models/connection-query-string-parameter.js";
export { ConnectionState, connectionStateSchema } from "./models/connection-state.js";
export {
  ConnectionStateCreateConnectionResponse,
  connectionStateCreateConnectionResponseSchema,
} from "./models/connection-state-create-connection-response.js";
export {
  ConnectionStateDeleteConnectionResponse,
  connectionStateDeleteConnectionResponseSchema,
} from "./models/connection-state-delete-connection-response.js";
export {
  ConnectionStateDescribeConnectionResponse,
  connectionStateDescribeConnectionResponseSchema,
} from "./models/connection-state-describe-connection-response.js";
export {
  ConnectionStateUpdateConnectionResponse,
  connectionStateUpdateConnectionResponseSchema,
} from "./models/connection-state-update-connection-response.js";
export {
  connectivityResourceConfigurationArnSchema,
  type ConnectivityResourceConfigurationArn,
} from "./models/connectivity-resource-configuration-arn.js";
export {
  connectivityResourceParametersSchema,
  type ConnectivityResourceParameters,
} from "./models/connectivity-resource-parameters.js";
export {
  createApiDestinationRequestSchema,
  type CreateApiDestinationRequest,
} from "./models/create-api-destination-request.js";
export {
  createApiDestinationResponseSchema,
  type CreateApiDestinationResponse,
} from "./models/create-api-destination-response.js";
export { createArchiveRequestSchema, type CreateArchiveRequest } from "./models/create-archive-request.js";
export { createArchiveResponseSchema, type CreateArchiveResponse } from "./models/create-archive-response.js";
export {
  createConnectionApiKeyAuthRequestParametersSchema,
  type CreateConnectionApiKeyAuthRequestParameters,
} from "./models/create-connection-api-key-auth-request-parameters.js";
export {
  createConnectionAuthRequestParametersSchema,
  type CreateConnectionAuthRequestParameters,
} from "./models/create-connection-auth-request-parameters.js";
export {
  createConnectionBasicAuthRequestParametersSchema,
  type CreateConnectionBasicAuthRequestParameters,
} from "./models/create-connection-basic-auth-request-parameters.js";
export {
  createConnectionOAuthClientRequestParametersSchema,
  type CreateConnectionOAuthClientRequestParameters,
} from "./models/create-connection-oauth-client-request-parameters.js";
export {
  createConnectionOAuthRequestParametersSchema,
  type CreateConnectionOAuthRequestParameters,
} from "./models/create-connection-oauth-request-parameters.js";
export {
  createConnectionRequestSchema,
  type CreateConnectionRequest,
} from "./models/create-connection-request.js";
export {
  createConnectionResponseSchema,
  type CreateConnectionResponse,
} from "./models/create-connection-response.js";
export { createEndpointRequestSchema, type CreateEndpointRequest } from "./models/create-endpoint-request.js";
export {
  createEndpointResponseSchema,
  type CreateEndpointResponse,
} from "./models/create-endpoint-response.js";
export {
  createEventBusRequestSchema,
  type CreateEventBusRequest,
} from "./models/create-event-bus-request.js";
export {
  createEventBusResponseSchema,
  type CreateEventBusResponse,
} from "./models/create-event-bus-response.js";
export {
  createPartnerEventSourceRequestSchema,
  type CreatePartnerEventSourceRequest,
} from "./models/create-partner-event-source-request.js";
export {
  createPartnerEventSourceResponseSchema,
  type CreatePartnerEventSourceResponse,
} from "./models/create-partner-event-source-response.js";
export {
  deactivateEventSourceRequestSchema,
  type DeactivateEventSourceRequest,
} from "./models/deactivate-event-source-request.js";
export { deadLetterConfigSchema, type DeadLetterConfig } from "./models/dead-letter-config.js";
export {
  deauthorizeConnectionRequestSchema,
  type DeauthorizeConnectionRequest,
} from "./models/deauthorize-connection-request.js";
export {
  deauthorizeConnectionResponseSchema,
  type DeauthorizeConnectionResponse,
} from "./models/deauthorize-connection-response.js";
export {
  deleteApiDestinationRequestSchema,
  type DeleteApiDestinationRequest,
} from "./models/delete-api-destination-request.js";
export { deleteArchiveRequestSchema, type DeleteArchiveRequest } from "./models/delete-archive-request.js";
export {
  deleteConnectionRequestSchema,
  type DeleteConnectionRequest,
} from "./models/delete-connection-request.js";
export {
  deleteConnectionResponseSchema,
  type DeleteConnectionResponse,
} from "./models/delete-connection-response.js";
export { deleteEndpointRequestSchema, type DeleteEndpointRequest } from "./models/delete-endpoint-request.js";
export {
  deleteEventBusRequestSchema,
  type DeleteEventBusRequest,
} from "./models/delete-event-bus-request.js";
export {
  deletePartnerEventSourceRequestSchema,
  type DeletePartnerEventSourceRequest,
} from "./models/delete-partner-event-source-request.js";
export { deleteRuleRequestSchema, type DeleteRuleRequest } from "./models/delete-rule-request.js";
export {
  describeApiDestinationRequestSchema,
  type DescribeApiDestinationRequest,
} from "./models/describe-api-destination-request.js";
export {
  describeApiDestinationResponseSchema,
  type DescribeApiDestinationResponse,
} from "./models/describe-api-destination-response.js";
export {
  describeArchiveRequestSchema,
  type DescribeArchiveRequest,
} from "./models/describe-archive-request.js";
export {
  describeArchiveResponseSchema,
  type DescribeArchiveResponse,
} from "./models/describe-archive-response.js";
export {
  describeConnectionConnectivityParametersSchema,
  type DescribeConnectionConnectivityParameters,
} from "./models/describe-connection-connectivity-parameters.js";
export {
  describeConnectionRequestSchema,
  type DescribeConnectionRequest,
} from "./models/describe-connection-request.js";
export {
  describeConnectionResourceParametersSchema,
  type DescribeConnectionResourceParameters,
} from "./models/describe-connection-resource-parameters.js";
export {
  describeConnectionResponseSchema,
  type DescribeConnectionResponse,
} from "./models/describe-connection-response.js";
export {
  describeEndpointRequestSchema,
  type DescribeEndpointRequest,
} from "./models/describe-endpoint-request.js";
export {
  describeEndpointResponseSchema,
  type DescribeEndpointResponse,
} from "./models/describe-endpoint-response.js";
export {
  describeEventBusRequestSchema,
  type DescribeEventBusRequest,
} from "./models/describe-event-bus-request.js";
export {
  describeEventBusResponseSchema,
  type DescribeEventBusResponse,
} from "./models/describe-event-bus-response.js";
export {
  describeEventSourceRequestSchema,
  type DescribeEventSourceRequest,
} from "./models/describe-event-source-request.js";
export {
  describeEventSourceResponseSchema,
  type DescribeEventSourceResponse,
} from "./models/describe-event-source-response.js";
export {
  describePartnerEventSourceRequestSchema,
  type DescribePartnerEventSourceRequest,
} from "./models/describe-partner-event-source-request.js";
export {
  describePartnerEventSourceResponseSchema,
  type DescribePartnerEventSourceResponse,
} from "./models/describe-partner-event-source-response.js";
export { describeReplayRequestSchema, type DescribeReplayRequest } from "./models/describe-replay-request.js";
export {
  describeReplayResponseSchema,
  type DescribeReplayResponse,
} from "./models/describe-replay-response.js";
export { describeRuleRequestSchema, type DescribeRuleRequest } from "./models/describe-rule-request.js";
export { describeRuleResponseSchema, type DescribeRuleResponse } from "./models/describe-rule-response.js";
export { disableRuleRequestSchema, type DisableRuleRequest } from "./models/disable-rule-request.js";
export { ecsParametersSchema, type EcsParameters } from "./models/ecs-parameters.js";
export { enableRuleRequestSchema, type EnableRuleRequest } from "./models/enable-rule-request.js";
export { endpointSchema, type Endpoint } from "./models/endpoint.js";
export { endpointEventBusSchema, type EndpointEventBus } from "./models/endpoint-event-bus.js";
export { eventBusSchema, type EventBus } from "./models/event-bus.js";
export { eventSourceSchema, type EventSource } from "./models/event-source.js";
export { failoverConfigSchema, type FailoverConfig } from "./models/failover-config.js";
export { HttpMethodEnum, httpMethodEnumSchema } from "./models/http-method-enum.js";
export {
  HttpMethodAmazonEventBridgeConnectionApi,
  httpMethodAmazonEventBridgeConnectionApiSchema,
} from "./models/http-method-amazon-event-bridge-connection-api.js";
export {
  HttpMethodCreateApiDestinationRequest,
  httpMethodCreateApiDestinationRequestSchema,
} from "./models/http-method-create-api-destination-request.js";
export {
  HttpMethodCreateConnectionOAuthRequestParameters,
  httpMethodCreateConnectionOAuthRequestParametersSchema,
} from "./models/http-method-create-connection-oauth-request-parameters.js";
export {
  HttpMethodUpdateApiDestinationRequest,
  httpMethodUpdateApiDestinationRequestSchema,
} from "./models/http-method-update-api-destination-request.js";
export { httpParametersSchema, type HttpParameters } from "./models/http-parameters.js";
export { IncludeDetail, includeDetailSchema } from "./models/include-detail.js";
export { inputTransformerSchema, type InputTransformer } from "./models/input-transformer.js";
export { internalExceptionSchema, type InternalException } from "./models/internal-exception.js";
export {
  internalExceptionErrorSchema,
  type InternalExceptionError,
} from "./models/internal-exception-error.js";
export {
  invalidEventPatternExceptionSchema,
  type InvalidEventPatternException,
} from "./models/invalid-event-pattern-exception.js";
export {
  invalidEventPatternExceptionErrorSchema,
  type InvalidEventPatternExceptionError,
} from "./models/invalid-event-pattern-exception-error.js";
export { kinesisParametersSchema, type KinesisParameters } from "./models/kinesis-parameters.js";
export { LaunchType, launchTypeSchema } from "./models/launch-type.js";
export { Level, levelSchema } from "./models/level.js";
export {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "./models/limit-exceeded-exception.js";
export {
  limitExceededExceptionErrorSchema,
  type LimitExceededExceptionError,
} from "./models/limit-exceeded-exception-error.js";
export {
  listApiDestinationsRequestSchema,
  type ListApiDestinationsRequest,
} from "./models/list-api-destinations-request.js";
export {
  listApiDestinationsResponseSchema,
  type ListApiDestinationsResponse,
} from "./models/list-api-destinations-response.js";
export { listArchivesRequestSchema, type ListArchivesRequest } from "./models/list-archives-request.js";
export { listArchivesResponseSchema, type ListArchivesResponse } from "./models/list-archives-response.js";
export {
  listConnectionsRequestSchema,
  type ListConnectionsRequest,
} from "./models/list-connections-request.js";
export {
  listConnectionsResponseSchema,
  type ListConnectionsResponse,
} from "./models/list-connections-response.js";
export { listEndpointsRequestSchema, type ListEndpointsRequest } from "./models/list-endpoints-request.js";
export { listEndpointsResponseSchema, type ListEndpointsResponse } from "./models/list-endpoints-response.js";
export {
  listEventBusesRequestSchema,
  type ListEventBusesRequest,
} from "./models/list-event-buses-request.js";
export {
  listEventBusesResponseSchema,
  type ListEventBusesResponse,
} from "./models/list-event-buses-response.js";
export {
  listEventSourcesRequestSchema,
  type ListEventSourcesRequest,
} from "./models/list-event-sources-request.js";
export {
  listEventSourcesResponseSchema,
  type ListEventSourcesResponse,
} from "./models/list-event-sources-response.js";
export {
  listPartnerEventSourceAccountsRequestSchema,
  type ListPartnerEventSourceAccountsRequest,
} from "./models/list-partner-event-source-accounts-request.js";
export {
  listPartnerEventSourceAccountsResponseSchema,
  type ListPartnerEventSourceAccountsResponse,
} from "./models/list-partner-event-source-accounts-response.js";
export {
  listPartnerEventSourcesRequestSchema,
  type ListPartnerEventSourcesRequest,
} from "./models/list-partner-event-sources-request.js";
export {
  listPartnerEventSourcesResponseSchema,
  type ListPartnerEventSourcesResponse,
} from "./models/list-partner-event-sources-response.js";
export { listReplaysRequestSchema, type ListReplaysRequest } from "./models/list-replays-request.js";
export { listReplaysResponseSchema, type ListReplaysResponse } from "./models/list-replays-response.js";
export {
  listRuleNamesByTargetRequestSchema,
  type ListRuleNamesByTargetRequest,
} from "./models/list-rule-names-by-target-request.js";
export {
  listRuleNamesByTargetResponseSchema,
  type ListRuleNamesByTargetResponse,
} from "./models/list-rule-names-by-target-response.js";
export { listRulesRequestSchema, type ListRulesRequest } from "./models/list-rules-request.js";
export { listRulesResponseSchema, type ListRulesResponse } from "./models/list-rules-response.js";
export {
  listTagsForResourceRequestSchema,
  type ListTagsForResourceRequest,
} from "./models/list-tags-for-resource-request.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export {
  listTargetsByRuleRequestSchema,
  type ListTargetsByRuleRequest,
} from "./models/list-targets-by-rule-request.js";
export {
  listTargetsByRuleResponseSchema,
  type ListTargetsByRuleResponse,
} from "./models/list-targets-by-rule-response.js";
export { logConfigSchema, type LogConfig } from "./models/log-config.js";
export { networkConfigurationSchema, type NetworkConfiguration } from "./models/network-configuration.js";
export {
  operationDisabledExceptionSchema,
  type OperationDisabledException,
} from "./models/operation-disabled-exception.js";
export {
  operationDisabledExceptionErrorSchema,
  type OperationDisabledExceptionError,
} from "./models/operation-disabled-exception-error.js";
export { partnerEventSourceSchema, type PartnerEventSource } from "./models/partner-event-source.js";
export {
  partnerEventSourceAccountSchema,
  type PartnerEventSourceAccount,
} from "./models/partner-event-source-account.js";
export { placementConstraintSchema, type PlacementConstraint } from "./models/placement-constraint.js";
export { placementStrategySchema, type PlacementStrategy } from "./models/placement-strategy.js";
export { primarySchema, type Primary } from "./models/primary.js";
export { PropagateTags, propagateTagsSchema } from "./models/propagate-tags.js";
export { putEventsRequestSchema, type PutEventsRequest } from "./models/put-events-request.js";
export {
  putEventsRequestEntrySchema,
  type PutEventsRequestEntry,
} from "./models/put-events-request-entry.js";
export { putEventsResponseSchema, type PutEventsResponse } from "./models/put-events-response.js";
export { putEventsResultEntrySchema, type PutEventsResultEntry } from "./models/put-events-result-entry.js";
export {
  putPartnerEventsRequestSchema,
  type PutPartnerEventsRequest,
} from "./models/put-partner-events-request.js";
export {
  putPartnerEventsRequestEntrySchema,
  type PutPartnerEventsRequestEntry,
} from "./models/put-partner-events-request-entry.js";
export {
  putPartnerEventsResponseSchema,
  type PutPartnerEventsResponse,
} from "./models/put-partner-events-response.js";
export {
  putPartnerEventsResultEntrySchema,
  type PutPartnerEventsResultEntry,
} from "./models/put-partner-events-result-entry.js";
export { putPermissionRequestSchema, type PutPermissionRequest } from "./models/put-permission-request.js";
export { putRuleRequestSchema, type PutRuleRequest } from "./models/put-rule-request.js";
export { putRuleResponseSchema, type PutRuleResponse } from "./models/put-rule-response.js";
export { putTargetsRequestSchema, type PutTargetsRequest } from "./models/put-targets-request.js";
export { putTargetsResponseSchema, type PutTargetsResponse } from "./models/put-targets-response.js";
export {
  putTargetsResultEntrySchema,
  type PutTargetsResultEntry,
} from "./models/put-targets-result-entry.js";
export {
  redshiftDataParametersSchema,
  type RedshiftDataParameters,
} from "./models/redshift-data-parameters.js";
export {
  removePermissionRequestSchema,
  type RemovePermissionRequest,
} from "./models/remove-permission-request.js";
export { removeTargetsRequestSchema, type RemoveTargetsRequest } from "./models/remove-targets-request.js";
export { removeTargetsResponseSchema, type RemoveTargetsResponse } from "./models/remove-targets-response.js";
export {
  removeTargetsResultEntrySchema,
  type RemoveTargetsResultEntry,
} from "./models/remove-targets-result-entry.js";
export { replaySchema, type Replay } from "./models/replay.js";
export { replayDestinationSchema, type ReplayDestination } from "./models/replay-destination.js";
export { replicationConfigSchema, type ReplicationConfig } from "./models/replication-config.js";
export {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "./models/resource-already-exists-exception.js";
export {
  resourceAlreadyExistsExceptionErrorSchema,
  type ResourceAlreadyExistsExceptionError,
} from "./models/resource-already-exists-exception-error.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { retryPolicySchema, type RetryPolicy } from "./models/retry-policy.js";
export { routingConfigSchema, type RoutingConfig } from "./models/routing-config.js";
export { ruleSchema, type Rule } from "./models/rule.js";
export { runCommandParametersSchema, type RunCommandParameters } from "./models/run-command-parameters.js";
export { runCommandTargetSchema, type RunCommandTarget } from "./models/run-command-target.js";
export {
  sageMakerPipelineParameterSchema,
  type SageMakerPipelineParameter,
} from "./models/sage-maker-pipeline-parameter.js";
export {
  sageMakerPipelineParametersSchema,
  type SageMakerPipelineParameters,
} from "./models/sage-maker-pipeline-parameters.js";
export { secondarySchema, type Secondary } from "./models/secondary.js";
export { sqsParametersSchema, type SqsParameters } from "./models/sqs-parameters.js";
export { startReplayRequestSchema, type StartReplayRequest } from "./models/start-replay-request.js";
export { startReplayResponseSchema, type StartReplayResponse } from "./models/start-replay-response.js";
export { State, stateSchema } from "./models/state.js";
export {
  StateAmazonEventBridgeEndpointApi,
  stateAmazonEventBridgeEndpointApiSchema,
} from "./models/state-amazon-event-bridge-endpoint-api.js";
export {
  StateAmazonEventBridgeOperationsApi,
  stateAmazonEventBridgeOperationsApiSchema,
} from "./models/state-amazon-event-bridge-operations-api.js";
export {
  StateAmazonEventBridgeReplayApi,
  stateAmazonEventBridgeReplayApiSchema,
} from "./models/state-amazon-event-bridge-replay-api.js";
export {
  StateAmazonEventBridgeRulesApi,
  stateAmazonEventBridgeRulesApiSchema,
} from "./models/state-amazon-event-bridge-rules-api.js";
export {
  StateCreateArchiveResponse,
  stateCreateArchiveResponseSchema,
} from "./models/state-create-archive-response.js";
export {
  StateCreateEndpointResponse,
  stateCreateEndpointResponseSchema,
} from "./models/state-create-endpoint-response.js";
export {
  StateDescribeEndpointResponse,
  stateDescribeEndpointResponseSchema,
} from "./models/state-describe-endpoint-response.js";
export { StateEndpoint, stateEndpointSchema } from "./models/state-endpoint.js";
export {
  StateUpdateEndpointResponse,
  stateUpdateEndpointResponseSchema,
} from "./models/state-update-endpoint-response.js";
export { StateVariantOgvhei, stateVariantOgvheiSchema } from "./models/state-variant-ogvhei.js";
export { StateVariantOmkasg, stateVariantOmkasgSchema } from "./models/state-variant-omkasg.js";
export { StateVariantUhazkk, stateVariantUhazkkSchema } from "./models/state-variant-uhazkk.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceRequestSchema, type TagResourceRequest } from "./models/tag-resource-request.js";
export { targetSchema, type Target } from "./models/target.js";
export {
  testEventPatternRequestSchema,
  type TestEventPatternRequest,
} from "./models/test-event-pattern-request.js";
export {
  testEventPatternResponseSchema,
  type TestEventPatternResponse,
} from "./models/test-event-pattern-response.js";
export { Type, typeSchema } from "./models/type.js";
export { TypePlacementStrategy, typePlacementStrategySchema } from "./models/type-placement-strategy.js";
export { untagResourceRequestSchema, type UntagResourceRequest } from "./models/untag-resource-request.js";
export {
  updateApiDestinationRequestSchema,
  type UpdateApiDestinationRequest,
} from "./models/update-api-destination-request.js";
export {
  updateApiDestinationResponseSchema,
  type UpdateApiDestinationResponse,
} from "./models/update-api-destination-response.js";
export { updateArchiveRequestSchema, type UpdateArchiveRequest } from "./models/update-archive-request.js";
export { updateArchiveResponseSchema, type UpdateArchiveResponse } from "./models/update-archive-response.js";
export {
  updateConnectionApiKeyAuthRequestParametersSchema,
  type UpdateConnectionApiKeyAuthRequestParameters,
} from "./models/update-connection-api-key-auth-request-parameters.js";
export {
  updateConnectionAuthRequestParametersSchema,
  type UpdateConnectionAuthRequestParameters,
} from "./models/update-connection-auth-request-parameters.js";
export {
  updateConnectionBasicAuthRequestParametersSchema,
  type UpdateConnectionBasicAuthRequestParameters,
} from "./models/update-connection-basic-auth-request-parameters.js";
export {
  updateConnectionOAuthClientRequestParametersSchema,
  type UpdateConnectionOAuthClientRequestParameters,
} from "./models/update-connection-oauth-client-request-parameters.js";
export {
  updateConnectionOAuthRequestParametersSchema,
  type UpdateConnectionOAuthRequestParameters,
} from "./models/update-connection-oauth-request-parameters.js";
export {
  updateConnectionRequestSchema,
  type UpdateConnectionRequest,
} from "./models/update-connection-request.js";
export {
  updateConnectionResponseSchema,
  type UpdateConnectionResponse,
} from "./models/update-connection-response.js";
export { updateEndpointRequestSchema, type UpdateEndpointRequest } from "./models/update-endpoint-request.js";
export {
  updateEndpointResponseSchema,
  type UpdateEndpointResponse,
} from "./models/update-endpoint-response.js";
export {
  updateEventBusRequestSchema,
  type UpdateEventBusRequest,
} from "./models/update-event-bus-request.js";
export {
  updateEventBusResponseSchema,
  type UpdateEventBusResponse,
} from "./models/update-event-bus-response.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAmazonEventBridgeArchivesApi,
  xAmzTargetAmazonEventBridgeArchivesApiSchema,
} from "./models/xamz-target-amazon-event-bridge-archives-api.js";
export {
  XAmzTargetAmazonEventBridgeConnectionApi,
  xAmzTargetAmazonEventBridgeConnectionApiSchema,
} from "./models/xamz-target-amazon-event-bridge-connection-api.js";
export {
  XAmzTargetAmazonEventBridgeEndpointApi,
  xAmzTargetAmazonEventBridgeEndpointApiSchema,
} from "./models/xamz-target-amazon-event-bridge-endpoint-api.js";
export {
  XAmzTargetAmazonEventBridgeEventBusApi,
  xAmzTargetAmazonEventBridgeEventBusApiSchema,
} from "./models/xamz-target-amazon-event-bridge-event-bus-api.js";
export {
  XAmzTargetAmazonEventBridgeEventBusesApi,
  xAmzTargetAmazonEventBridgeEventBusesApiSchema,
} from "./models/xamz-target-amazon-event-bridge-event-buses-api.js";
export {
  XAmzTargetAmazonEventBridgeEventsApi,
  xAmzTargetAmazonEventBridgeEventsApiSchema,
} from "./models/xamz-target-amazon-event-bridge-events-api.js";
export {
  XAmzTargetAmazonEventBridgeOperationsApi,
  xAmzTargetAmazonEventBridgeOperationsApiSchema,
} from "./models/xamz-target-amazon-event-bridge-operations-api.js";
export {
  XAmzTargetAmazonEventBridgePartnerEventSourceApi,
  xAmzTargetAmazonEventBridgePartnerEventSourceApiSchema,
} from "./models/xamz-target-amazon-event-bridge-partner-event-source-api.js";
export {
  XAmzTargetAmazonEventBridgeReplayApi,
  xAmzTargetAmazonEventBridgeReplayApiSchema,
} from "./models/xamz-target-amazon-event-bridge-replay-api.js";
export {
  XAmzTargetAmazonEventBridgeRulesApi,
  xAmzTargetAmazonEventBridgeRulesApiSchema,
} from "./models/xamz-target-amazon-event-bridge-rules-api.js";
export {
  XAmzTargetAmazonEventBridgeTargetsApi,
  xAmzTargetAmazonEventBridgeTargetsApiSchema,
} from "./models/xamz-target-amazon-event-bridge-targets-api.js";
export {
  XAmzTargetCreateEventBus,
  xAmzTargetCreateEventBusSchema,
} from "./models/xamz-target-create-event-bus.js";
export {
  XAmzTargetDeactivateEventSource,
  xAmzTargetDeactivateEventSourceSchema,
} from "./models/xamz-target-deactivate-event-source.js";
export {
  XAmzTargetDeauthorizeConnection,
  xAmzTargetDeauthorizeConnectionSchema,
} from "./models/xamz-target-deauthorize-connection.js";
export {
  XAmzTargetDeleteApiDestination,
  xAmzTargetDeleteApiDestinationSchema,
} from "./models/xamz-target-delete-api-destination.js";
export {
  XAmzTargetDeleteArchive,
  xAmzTargetDeleteArchiveSchema,
} from "./models/xamz-target-delete-archive.js";
export {
  XAmzTargetDeleteConnection,
  xAmzTargetDeleteConnectionSchema,
} from "./models/xamz-target-delete-connection.js";
export {
  XAmzTargetDeleteEndpoint,
  xAmzTargetDeleteEndpointSchema,
} from "./models/xamz-target-delete-endpoint.js";
export {
  XAmzTargetDeleteEventBus,
  xAmzTargetDeleteEventBusSchema,
} from "./models/xamz-target-delete-event-bus.js";
export {
  XAmzTargetDeletePartnerEventSource,
  xAmzTargetDeletePartnerEventSourceSchema,
} from "./models/xamz-target-delete-partner-event-source.js";
export {
  XAmzTargetDescribeApiDestination,
  xAmzTargetDescribeApiDestinationSchema,
} from "./models/xamz-target-describe-api-destination.js";
export {
  XAmzTargetDescribeArchive,
  xAmzTargetDescribeArchiveSchema,
} from "./models/xamz-target-describe-archive.js";
export {
  XAmzTargetDescribeConnection,
  xAmzTargetDescribeConnectionSchema,
} from "./models/xamz-target-describe-connection.js";
export {
  XAmzTargetDescribeEndpoint,
  xAmzTargetDescribeEndpointSchema,
} from "./models/xamz-target-describe-endpoint.js";
export {
  XAmzTargetDescribeEventBus,
  xAmzTargetDescribeEventBusSchema,
} from "./models/xamz-target-describe-event-bus.js";
export {
  XAmzTargetDescribeEventSource,
  xAmzTargetDescribeEventSourceSchema,
} from "./models/xamz-target-describe-event-source.js";
export {
  XAmzTargetDescribePartnerEventSource,
  xAmzTargetDescribePartnerEventSourceSchema,
} from "./models/xamz-target-describe-partner-event-source.js";
export {
  XAmzTargetDescribeReplay,
  xAmzTargetDescribeReplaySchema,
} from "./models/xamz-target-describe-replay.js";
export { XAmzTargetDescribeRule, xAmzTargetDescribeRuleSchema } from "./models/xamz-target-describe-rule.js";
export { XAmzTargetDisableRule, xAmzTargetDisableRuleSchema } from "./models/xamz-target-disable-rule.js";
export { XAmzTargetEnableRule, xAmzTargetEnableRuleSchema } from "./models/xamz-target-enable-rule.js";
export {
  XAmzTargetListApiDestinations,
  xAmzTargetListApiDestinationsSchema,
} from "./models/xamz-target-list-api-destinations.js";
export { XAmzTargetListArchives, xAmzTargetListArchivesSchema } from "./models/xamz-target-list-archives.js";
export {
  XAmzTargetListConnections,
  xAmzTargetListConnectionsSchema,
} from "./models/xamz-target-list-connections.js";
export {
  XAmzTargetListEndpoints,
  xAmzTargetListEndpointsSchema,
} from "./models/xamz-target-list-endpoints.js";
export {
  XAmzTargetListEventSources,
  xAmzTargetListEventSourcesSchema,
} from "./models/xamz-target-list-event-sources.js";
export {
  XAmzTargetListPartnerEventSourceAccounts,
  xAmzTargetListPartnerEventSourceAccountsSchema,
} from "./models/xamz-target-list-partner-event-source-accounts.js";
export {
  XAmzTargetListPartnerEventSources,
  xAmzTargetListPartnerEventSourcesSchema,
} from "./models/xamz-target-list-partner-event-sources.js";
export { XAmzTargetListReplays, xAmzTargetListReplaysSchema } from "./models/xamz-target-list-replays.js";
export {
  XAmzTargetListRuleNamesByTarget,
  xAmzTargetListRuleNamesByTargetSchema,
} from "./models/xamz-target-list-rule-names-by-target.js";
export { XAmzTargetListRules, xAmzTargetListRulesSchema } from "./models/xamz-target-list-rules.js";
export {
  XAmzTargetListTagsForResource,
  xAmzTargetListTagsForResourceSchema,
} from "./models/xamz-target-list-tags-for-resource.js";
export {
  XAmzTargetPutPartnerEvents,
  xAmzTargetPutPartnerEventsSchema,
} from "./models/xamz-target-put-partner-events.js";
export {
  XAmzTargetPutPermission,
  xAmzTargetPutPermissionSchema,
} from "./models/xamz-target-put-permission.js";
export { XAmzTargetPutRule, xAmzTargetPutRuleSchema } from "./models/xamz-target-put-rule.js";
export { XAmzTargetPutTargets, xAmzTargetPutTargetsSchema } from "./models/xamz-target-put-targets.js";
export {
  XAmzTargetRemovePermission,
  xAmzTargetRemovePermissionSchema,
} from "./models/xamz-target-remove-permission.js";
export {
  XAmzTargetRemoveTargets,
  xAmzTargetRemoveTargetsSchema,
} from "./models/xamz-target-remove-targets.js";
export { XAmzTargetStartReplay, xAmzTargetStartReplaySchema } from "./models/xamz-target-start-replay.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetTestEventPattern,
  xAmzTargetTestEventPatternSchema,
} from "./models/xamz-target-test-event-pattern.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export {
  XAmzTargetUpdateApiDestination,
  xAmzTargetUpdateApiDestinationSchema,
} from "./models/xamz-target-update-api-destination.js";
export {
  XAmzTargetUpdateArchive,
  xAmzTargetUpdateArchiveSchema,
} from "./models/xamz-target-update-archive.js";
export {
  XAmzTargetUpdateConnection,
  xAmzTargetUpdateConnectionSchema,
} from "./models/xamz-target-update-connection.js";
export {
  XAmzTargetUpdateEndpoint,
  xAmzTargetUpdateEndpointSchema,
} from "./models/xamz-target-update-endpoint.js";
export {
  XAmzTargetUpdateEventBus,
  xAmzTargetUpdateEventBusSchema,
} from "./models/xamz-target-update-event-bus.js";

export {
  CoreError as AmazonEventbridgeError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
