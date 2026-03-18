# Portfolio Simulator 3000

Small program to simulate a stocks portfolio with the ability to rebalance.
Intended for job application purposes at Fintual.

## Modify parameters

The simulated portfolio can me modified in the `main.ts` file, by adding or removing stocks or its intended allocated stocks.
To add to the list of possible stock symbols available, add them to the list at the top of `stock.ts`

## How to run:

### Requirements:
 - Node 22+

Run using:
```
tsx main.ts
```

To install `tsx`:
```
npm install -g tsx
```

## About the process

Included is a `agent_chat.md` file, which details the initial conversation I had with ChatGPT (free version) to give me a better idea and understanding of the problem at hand. Although I have some knowledge on the matter, I wanted to make sure I had a clear picture of what exactly I was doing.
In general, I like to talk about problems with matter experts or stakeholders before coming to a final solution, but in this case I had none, and my rubber duck refused to give a better explanation - I *had* to settle with the robot.
One modification that could be made is to have the `rebalance` method return a list of "TradeAction" objects, each with an action and amount properties, instead of directly printing within the method.