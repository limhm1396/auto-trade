import type { Holding, OrderResult, Ticker } from "../types";
import type { Exchange } from "./exchange";

export interface Bridge<TInput> {
  connect(exchange: Exchange): void;
  prepareInput(holdings: Holding[], targets?: Ticker[]): Promise<TInput>;
  record(results: OrderResult[]): Promise<void>;
}