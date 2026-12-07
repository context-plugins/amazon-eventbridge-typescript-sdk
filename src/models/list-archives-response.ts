import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { archiveSchema, type Archive } from "./archive.js";

export type ListArchivesResponse = {
  /** An array of Archive objects that include details about an archive. */
  archives?: Archive[];
  /**
   * A token indicating there are more results available. If there are no more results, no token is
   * included in the response. The value of nextToken is a unique pagination token for each page. To
   * retrieve the next page of results, make the call again using the returned token. Keep all other
   * arguments unchanged. Using an expired pagination token results in an HTTP 400 InvalidToken
   * error.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listArchivesResponseSchema: Schema<ListArchivesResponse> = s.object<ListArchivesResponse>(
  {
    archives: s.optional(s.array(s.lazy(() => archiveSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      archives: "Archives",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
