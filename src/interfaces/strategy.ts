import type { Order } from "../types";

export interface Strategy<TInput> {
  decide: (input: TInput) => Order[];
}
