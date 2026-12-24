import type { Bridge, Exchange, Strategy } from "./interfaces";
import type { OrderResult, Ticker } from "./types";

export class Trader<TInput> {
  private readonly exchange: Exchange;
  private readonly strategy: Strategy<TInput>;
  private readonly bridge: Bridge<TInput>;
  private readonly targets?: Ticker[] | undefined;

  constructor({ exchange, strategy, bridge, targets }: {
    exchange: Exchange;
    strategy: Strategy<TInput>;
    bridge: Bridge<TInput>;
    targets?: Ticker[];
  }) {
    this.exchange = exchange;
    this.strategy = strategy;
    this.bridge = bridge;
    this.targets = targets;
    bridge.connect(exchange);
  }

  async run(): Promise<OrderResult[]> {
    const holdings = await this.exchange.getHoldings();
    const input = await this.bridge.prepareInput(holdings, this.targets);
    const orders = this.strategy.decide(input);
    const results = await this.exchange.order(orders);
    await this.bridge.record(results);
    return results;
  }
}