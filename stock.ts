/**
 * Possible stock symbols, for improved operation safety.
 */
export const stockSymbols = [
    'META', 'APPL', 'GOOG', 'NFLX'
] as const;

export class Stock {
    private currentPrice: number = -1;

    constructor(
        public readonly symbol: string,
    ) {}

    /**
     * Gets the current price. If no price has been obtained before
     * or the reset flag is present, the price is generated as
     *  a random number between 0 and 100 with two decimal places
     * to emulate a price value in USD
     * 
     * @returns the current price, with two decimal places
     */
    public getCurrentPrice(reset: boolean = false): number {
        if (this.currentPrice < 0 || reset) {
            //console.debug(`resetting price of ${this.symbol}`);

            const price = Math.random() * 100;

            // Make sure the value only has 2 decimal places 
            this.currentPrice = Math.round(price * 100) / 100;
        }

        return this.currentPrice;
    }
}

export type StockSymbol = (typeof stockSymbols)[number];

/**
 * Mock data source for stocks, with lazy caching of already-"retrieved"
 * stocks for improved consistency, as only one instance of Stock
 * can exist per symbol.
 */
const STOCKS_MOCK_DS: Map<StockSymbol, Stock> = new Map();

export function getStock(symbol: StockSymbol) {
    let stock = STOCKS_MOCK_DS.get(symbol);

    if (stock === undefined) {
        //console.debug(`creating Stock instance for ${symbol}`);

        stock = new Stock(symbol);
        STOCKS_MOCK_DS.set(symbol, stock);
    }

    return stock;
}

export function printStocks(): void {
    for (const stock of STOCKS_MOCK_DS.values()) {
        console.log(`${stock.symbol}\t: $${stock.getCurrentPrice().toFixed(2)}`);
    }
}