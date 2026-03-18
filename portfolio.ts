import { StockSymbol, getStock } from './stock';

/**
 * Represents a stocks portfolio with a target stocks/shares allocation (0-100)
 * for a given symbol. It is assumed the values given when constructing an instance
 * add up to 1.
 */
export class Portfolio {
    private readonly stocksShares: Map<StockSymbol, number> = new Map();

    constructor(
        private readonly targetAllocation: Map<StockSymbol, number>
    ) {}

    /**
     * Adds a stock to the portfolio
     * 
     * @param symbol the stock symbol 
     * @param amount the amount of shares for the specified symbol
     */
    public addStock(symbol: StockSymbol, amount: number): void {
        if (!this.stocksShares.has(symbol) && amount >= 0) {
            this.stocksShares.set(symbol, amount);
        }
    }

    /**
     * Reviews the current portfolio's stocks and compares to the target allocation,
     * giving instructions on what stocks should be sold or bought to reach the
     * desired percentages.
     * 
     * The percentages are obtained by:
     * 1. Calculating total value of the portfolio
     * 2. For each target allocation share:
     *   2.1. Compute the target amount of shares
     *   2.2. Compare with the current amount
     *   2.3. Print the buy/sell instructions
     * 3. For each stock in the portfolio not in the allocation:
     *   3.1. Print the "sell all" instruction for the given stock
     */
    public rebalance(): void {
        const totalValue = this.getTotalValue();

        for (const allocationSymbol of this.targetAllocation.keys()) {
            const expectedPercent = this.targetAllocation.get(allocationSymbol) ?? 0;

            // Get the stock for that symbol from the portfolio
            const stockOwned = this.stocksShares.get(allocationSymbol);
            
            // Get stock and price from data source
            const stock = getStock(allocationSymbol);
            const price = stock.getCurrentPrice();

            // Get amount or default to 0 (if no shares are owned for the stock)
            const amount = stockOwned ?? 0;

            // Calculate how many shares the portfolio *should* have based on target allocation
            // This is rounded given share amounts are integers
            const expectedAmount = Math.round(expectedPercent * totalValue / price);

            // Get the action and amount of the action expected
            const difference = Math.abs(expectedAmount - amount);
            const action = expectedAmount > amount ? "BUY" : "SELL";
            console.log(`For symbol ${allocationSymbol} - ${action} ${difference} shares`);
        }

        // For stocks not in the target allocation, notify the need to sell all shares
        for (const stockOwnedSymbol of this.stocksShares.keys()) {
            if (!this.targetAllocation.has(stockOwnedSymbol as StockSymbol)) {
                console.log(`Sell all of ${stockOwnedSymbol}`);
            }
        }
    }

    /**
     * Prints the portfolio stocks and the shares for each, as well as the total value
     */
    public printPortfolio(): void {
        for (const stockShare of this.stocksShares.entries()) {
            // 0 -> key   -> stock symbol
            // 1 -> value -> stock amount
            console.log(`${stockShare[0]}\t: ${stockShare[1]}`);
        }

        console.log(`\nTotal value: $${this.getTotalValue().toFixed(2)}`)
    }

    /**
     * Prints the target allocation for the portfolio, with the selected
     * stocks and the percentage for each
     */
    public printAllocation(): void {
        for (const allocation of this.targetAllocation.entries()) {
            // 0 -> key   -> stock symbol
            // 1 -> value -> target percentage (0 <= p <= 1)
            console.log(`${allocation[0]}\t: ${(allocation[1] * 100).toFixed(2)}%`);
        }
    }

    /**
     * Calculates the total value for the current portfolio
     * 
     * @returns The total portfolio value
     */
    private getTotalValue(): number {
        let totalPrice = 0;
        for (const stockOwned of this.stocksShares.entries()) {
            // 0 -> key   -> stock symbol
            // 1 -> value -> stock amount
            const price = getStock(stockOwned[0]).getCurrentPrice();
            totalPrice += stockOwned[1] * price;
        }

        return totalPrice;
    }
}
