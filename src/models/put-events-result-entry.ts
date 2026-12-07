import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutEventsResultEntry = {
  /** The ID of the event. */
  eventId?: string;
  /**
   * The error code that indicates why the event submission failed. Retryable errors include:
   * InternalFailure The request processing has failed because of an unknown error, exception or
   * failure. ThrottlingException The request was denied due to request throttling. Non-retryable
   * errors include: AccessDeniedException You do not have sufficient access to perform this action.
   * InvalidAccountIdException The account ID provided is not valid. InvalidArgument A specified
   * parameter is not valid. MalformedDetail The JSON provided is not valid. RedactionFailure
   * Redacting the CloudTrail event failed. NotAuthori
   */
  errorCode?: string;
  /** The error message that explains why the event submission failed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEventsResultEntrySchema: Schema<PutEventsResultEntry> = s.object<PutEventsResultEntry>(
  {
    eventId: s.optional(s.string()),
    errorCode: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    _keysMap: {
      eventId: "EventId",
      errorCode: "ErrorCode",
      errorMessage: "ErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
