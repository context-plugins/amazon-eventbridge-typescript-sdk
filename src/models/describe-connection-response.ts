import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizationTypeDescribeConnectionResponseSchema,
  type AuthorizationTypeDescribeConnectionResponse,
} from "./authorization-type-describe-connection-response.js";
import {
  connectionAuthResponseParametersSchema,
  type ConnectionAuthResponseParameters,
} from "./connection-auth-response-parameters.js";
import {
  connectionStateDescribeConnectionResponseSchema,
  type ConnectionStateDescribeConnectionResponse,
} from "./connection-state-describe-connection-response.js";
import {
  describeConnectionConnectivityParametersSchema,
  type DescribeConnectionConnectivityParameters,
} from "./describe-connection-connectivity-parameters.js";

export type DescribeConnectionResponse = {
  /** The ARN of the connection retrieved. */
  connectionArn?: string;
  /** The name of the connection retrieved. */
  name?: string;
  /** The description for the connection retrieved. */
  description?: string;
  invocationConnectivityParameters?: DescribeConnectionConnectivityParameters;
  /** The state of the connection retrieved. */
  connectionState?: ConnectionStateDescribeConnectionResponse;
  /** The reason that the connection is in the current connection state. */
  stateReason?: string;
  /** The type of authorization specified for the connection. */
  authorizationType?: AuthorizationTypeDescribeConnectionResponse;
  /**
   * The ARN of the secret created from the authorization parameters specified for the connection.
   */
  secretArn?: string;
  /**
   * The identifier of the KMS customer managed key for EventBridge to use to encrypt the
   * connection, if one has been specified. For more information, see Encrypting connections in the
   * Amazon EventBridge User Guide.
   */
  kmsKeyIdentifier?: string;
  authParameters?: ConnectionAuthResponseParameters;
  /** A time stamp for the time that the connection was created. */
  creationTime?: Date;
  /** A time stamp for the time that the connection was last modified. */
  lastModifiedTime?: Date;
  /** A time stamp for the time that the connection was last authorized. */
  lastAuthorizedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectionResponseSchema: Schema<DescribeConnectionResponse> =
  s.object<DescribeConnectionResponse>(
    {
      connectionArn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      invocationConnectivityParameters: s.optional(
        s.lazy(() => describeConnectionConnectivityParametersSchema),
      ),
      connectionState: s.optional(s.lazy(() => connectionStateDescribeConnectionResponseSchema)),
      stateReason: s.optional(s.string()),
      authorizationType: s.optional(s.lazy(() => authorizationTypeDescribeConnectionResponseSchema)),
      secretArn: s.optional(s.string()),
      kmsKeyIdentifier: s.optional(s.string()),
      authParameters: s.optional(s.lazy(() => connectionAuthResponseParametersSchema)),
      creationTime: s.optional(s.dateTime()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastAuthorizedTime: s.optional(s.dateTime()),
      _keysMap: {
        connectionArn: "ConnectionArn",
        name: "Name",
        description: "Description",
        invocationConnectivityParameters: "InvocationConnectivityParameters",
        connectionState: "ConnectionState",
        stateReason: "StateReason",
        authorizationType: "AuthorizationType",
        secretArn: "SecretArn",
        kmsKeyIdentifier: "KmsKeyIdentifier",
        authParameters: "AuthParameters",
        creationTime: "CreationTime",
        lastModifiedTime: "LastModifiedTime",
        lastAuthorizedTime: "LastAuthorizedTime",
      },
    },
    { additionalProperties: s.json() },
  );
