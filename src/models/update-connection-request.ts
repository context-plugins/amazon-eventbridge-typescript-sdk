import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizationTypeUpdateConnectionRequestSchema,
  type AuthorizationTypeUpdateConnectionRequest,
} from "./authorization-type-update-connection-request.js";
import {
  connectivityResourceParametersSchema,
  type ConnectivityResourceParameters,
} from "./connectivity-resource-parameters.js";
import {
  updateConnectionAuthRequestParametersSchema,
  type UpdateConnectionAuthRequestParameters,
} from "./update-connection-auth-request-parameters.js";

export type UpdateConnectionRequest = {
  /** The name of the connection to update. */
  name: string;
  /** A description for the connection. */
  description?: string;
  /** The type of authorization to use for the connection. */
  authorizationType?: AuthorizationTypeUpdateConnectionRequest;
  authParameters?: UpdateConnectionAuthRequestParameters;
  invocationConnectivityParameters?: ConnectivityResourceParameters;
  /**
   * The identifier of the KMS customer managed key for EventBridge to use, if you choose to use a
   * customer managed key to encrypt this connection. The identifier can be the key Amazon Resource
   * Name (ARN), KeyId, key alias, or key alias ARN. If you do not specify a customer managed key
   * identifier, EventBridge uses an Amazon Web Services owned key to encrypt the connection. For
   * more information, see Identify and view keys in the Key Management Service Developer Guide.
   */
  kmsKeyIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectionRequestSchema: Schema<UpdateConnectionRequest> =
  s.object<UpdateConnectionRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      authorizationType: s.optional(s.lazy(() => authorizationTypeUpdateConnectionRequestSchema)),
      authParameters: s.optional(s.lazy(() => updateConnectionAuthRequestParametersSchema)),
      invocationConnectivityParameters: s.optional(s.lazy(() => connectivityResourceParametersSchema)),
      kmsKeyIdentifier: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        description: "Description",
        authorizationType: "AuthorizationType",
        authParameters: "AuthParameters",
        invocationConnectivityParameters: "InvocationConnectivityParameters",
        kmsKeyIdentifier: "KmsKeyIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
