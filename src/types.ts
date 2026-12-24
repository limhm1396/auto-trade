export type Ticker = string;

export type Holding = {
    ticker: Ticker;
    quantity: number;
};

export type Price = {
    ticker: Ticker;
    price: number;
};

export type Buy = {
    ticker: Ticker;
    side: "buy";
    amount: number; // 금액(상한)
};

export type Sell = {
    ticker: Ticker;
    side: "sell";
    quantity: number; // 수량
};

export type Order = Buy | Sell;

export type OrderResult = {
    ticker: Ticker;
    side: Order["side"];
    isFilled: boolean;
};