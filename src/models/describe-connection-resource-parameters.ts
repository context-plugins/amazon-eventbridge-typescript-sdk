import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeConnectionResourceParameters = {
  /** The Amazon Resource Name (ARN) of the resource configuration for the private API. */
  resourceConfigurationArn: string;
  /**
   * For connections to private APIs, the Amazon Resource Name (ARN) of the resource association
   * EventBridge created between the connection and the private API's resource configuration. For
   * more information, see Managing service network resource associations for connections in the
   * Amazon EventBridge User Guide .
   */
  resourceAssociationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectionResourceParametersSchema: Schema<DescribeConnectionResourceParameters> =
  s.object<DescribeConnectionResourceParameters>(
    {
      resourceConfigurationArn: s.string(),
      resourceAssociationArn: s.string(),
      _keysMap: {
        resourceConfigurationArn: "ResourceConfigurationArn",
        resourceAssociationArn: "ResourceAssociationArn",
      },
    },
    { additionalProperties: s.json() },
  );
