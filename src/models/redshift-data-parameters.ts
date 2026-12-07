import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftDataParameters = {
  /**
   * The name or ARN of the secret that enables access to the database. Required when authenticating
   * using Amazon Web Services Secrets Manager.
   */
  secretManagerArn?: string;
  /** The name of the database. Required when authenticating using temporary credentials. */
  database: string;
  /** The database user name. Required when authenticating using temporary credentials. */
  dbUser?: string;
  /** The SQL statement text to run. */
  sql?: string;
  /**
   * The name of the SQL statement. You can name the SQL statement when you create it to identify
   * the query.
   */
  statementName?: string;
  /** Indicates whether to send an event back to EventBridge after the SQL statement runs. */
  withEvent?: boolean;
  /**
   * One or more SQL statements to run. The SQL statements are run as a single transaction. They run
   * serially in the order of the array. Subsequent SQL statements don't start until the previous
   * statement in the array completes. If any SQL statement fails, then because they are run as one
   * transaction, all work is rolled back.
   */
  sqls?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftDataParametersSchema: Schema<RedshiftDataParameters> = s.object<RedshiftDataParameters>(
  {
    secretManagerArn: s.optional(s.string()),
    database: s.string(),
    dbUser: s.optional(s.string()),
    sql: s.optional(s.string()),
    statementName: s.optional(s.string()),
    withEvent: s.optional(s.boolean()),
    sqls: s.optional(s.array(s.string())),
    _keysMap: {
      secretManagerArn: "SecretManagerArn",
      database: "Database",
      dbUser: "DbUser",
      sql: "Sql",
      statementName: "StatementName",
      withEvent: "WithEvent",
      sqls: "Sqls",
    },
  },
  { additionalProperties: s.json() },
);
