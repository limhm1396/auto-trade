import type { Holding, Order, OrderResult, Price, Ticker } from "../types";

export interface Exchange {
    getHoldings(): Promise<Holding[]>;
    getPrices(tickers: Ticker[]): Promise<Price[]>;
    order(orders: Order[]): Promise<OrderResult[]>;
}