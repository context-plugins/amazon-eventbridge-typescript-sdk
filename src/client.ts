import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { ApiDestinationApi } from "./resources/api-destination-api.js";
import { Archives } from "./resources/archives.js";
import { ConnectionApi } from "./resources/connection-api.js";
import { EndpointApi } from "./resources/endpoint-api.js";
import { EventBusApi } from "./resources/event-bus-api.js";
import { EventBuses } from "./resources/event-buses.js";
import { Events } from "./resources/events.js";
import { Operations } from "./resources/operations.js";
import { PartnerEventSourceApi } from "./resources/partner-event-source-api.js";
import { ReplayApi } from "./resources/replay-api.js";
import { Rules } from "./resources/rules.js";
import { Targets } from "./resources/targets.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon EventBridge. 5 operation(s).
 */
export class AmazonEventbridgeClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #apiDestinationApi?: ApiDestinationApi;
  #archives?: Archives;
  #connectionApi?: ConnectionApi;
  #endpointApi?: EndpointApi;
  #eventBusApi?: EventBusApi;
  #eventBuses?: EventBuses;
  #events?: Events;
  #operations?: Operations;
  #partnerEventSourceApi?: PartnerEventSourceApi;
  #replayApi?: ReplayApi;
  #rules?: Rules;
  #targets?: Targets;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_EVENTBRIDGE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonEventbridgeClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get apiDestinationApi(): ApiDestinationApi {
    return (this.#apiDestinationApi ??= new ApiDestinationApi(this.#rawClient, this.#servers, this.#auth));
  }

  get archives(): Archives {
    return (this.#archives ??= new Archives(this.#rawClient, this.#servers, this.#auth));
  }

  get connectionApi(): ConnectionApi {
    return (this.#connectionApi ??= new ConnectionApi(this.#rawClient, this.#servers, this.#auth));
  }

  get endpointApi(): EndpointApi {
    return (this.#endpointApi ??= new EndpointApi(this.#rawClient, this.#servers, this.#auth));
  }

  get eventBusApi(): EventBusApi {
    return (this.#eventBusApi ??= new EventBusApi(this.#rawClient, this.#servers, this.#auth));
  }

  get eventBuses(): EventBuses {
    return (this.#eventBuses ??= new EventBuses(this.#rawClient, this.#servers, this.#auth));
  }

  get events(): Events {
    return (this.#events ??= new Events(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get partnerEventSourceApi(): PartnerEventSourceApi {
    return (this.#partnerEventSourceApi ??= new PartnerEventSourceApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get replayApi(): ReplayApi {
    return (this.#replayApi ??= new ReplayApi(this.#rawClient, this.#servers, this.#auth));
  }

  get rules(): Rules {
    return (this.#rules ??= new Rules(this.#rawClient, this.#servers, this.#auth));
  }

  get targets(): Targets {
    return (this.#targets ??= new Targets(this.#rawClient, this.#servers, this.#auth));
  }
}
