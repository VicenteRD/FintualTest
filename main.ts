import { Portfolio } from './portfolio';
import { printStocks, stockSymbols } from './stock';

function main(): void {
    console.log('-*-*-*-*-*-*-*-*-');
    console.log(`Available stocks: ${stockSymbols}`);
    console.log('-*-*-*-*-*-*-*-*-');

    const portfolio = new Portfolio(
        new Map([
            ['APPL', 0.6],
            ['META', 0.4]
        ])
    );

    portfolio.addStock('GOOG', 100);
    portfolio.addStock('APPL', 250);
    portfolio.addStock('NFLX', 75);

    console.log("\nPortfolio\n---------");
    portfolio.printPortfolio();

    console.log("\nAllocation\n----------");
    portfolio.printAllocation();
    
    console.log("\nRebalancing\n-----------");
    portfolio.rebalance();

    console.log("\nPrices\n------");
    printStocks();

}

main();
