QUESTION
--------
Explain to me this problem, what the program / the functions are supposed to do. Assume I have no knowledge of what a portfolio or stocks are. If needed, attach pseudo-code to explanations:

You’re building a portfolio management module, part of a personal investments and trading app
Construct a simple Portfolio class that has a collection of Stocks. Assume each Stock has a “Current Price” method that receives the last available price. Also, the Portfolio class has a collection of “allocated” Stocks that represents the distribution of the Stocks the Portfolio is aiming (i.e. 40% META, 60% APPL)
Provide a portfolio rebalance method to know which Stocks should be sold and which ones should be bought to have a balanced Portfolio based on the portfolio’s allocation.
Add documentation/comments to understand your thinking process and solution

ANSWER
-------

Let’s start from **zero knowledge** and build the idea step-by-step. I’ll explain:

1. What stocks and portfolios are
2. What the program is supposed to model
3. What data the classes should store
4. What the **rebalance** function should do
5. Example with numbers
6. Pseudocode structure

---

# 1. Basic concept (no finance knowledge)

### Stock

A **stock** represents **a small piece of ownership in a company**.

Example companies:

* Apple
* Meta Platforms

If you buy stock in Apple, you own a tiny part of the company.

Each stock has a **price**, which changes constantly.

Example:

| Stock | Price |
| ----- | ----- |
| Apple | $200  |
| Meta  | $300  |

This is what **Current Price** refers to — the latest available price.

---

### Portfolio

A **portfolio** is simply **the list of investments you own**.

Example portfolio:

| Stock | Shares Owned |
| ----- | ------------ |
| Apple | 10           |
| Meta  | 5            |

Your portfolio contains **multiple stocks**.

---

# 2. What “allocation” means

A portfolio often has a **target distribution**.

Example target allocation:

| Stock | Target Percentage |
| ----- | ----------------- |
| Apple | 60%               |
| Meta  | 40%               |

This means:

* 60% of your money should be in Apple
* 40% of your money should be in Meta

This is called **portfolio allocation**.

---

# 3. Why “rebalancing” exists

Stock prices change constantly.

That means your **portfolio percentages drift over time**.

Example:

Initial situation:

| Stock | Shares | Price | Value |
| ----- | ------ | ----- | ----- |
| Apple | 10     | 100   | 1000  |
| Meta  | 10     | 100   | 1000  |

Total portfolio value = **2000**

Percentages:

Apple = 50%
Meta = 50%

---

Now the prices change:

| Stock | Shares | Price | Value |
| ----- | ------ | ----- | ----- |
| Apple | 10     | 200   | 2000  |
| Meta  | 10     | 100   | 1000  |

Total value = **3000**

New percentages:

Apple = **66.6%**
Meta = **33.3%**

But suppose the target allocation is:

Apple = **50%**
Meta = **50%**

The portfolio is **unbalanced**.

---

# 4. What the rebalance method must do

The **rebalance function** determines:

* what stocks to **sell**
* what stocks to **buy**

so the portfolio matches the **target allocation**.

---

### Example rebalance calculation

Portfolio value = **3000**

Target = 50/50

Target values:

| Stock | Target % | Target Value |
| ----- | -------- | ------------ |
| Apple | 50%      | 1500         |
| Meta  | 50%      | 1500         |

Current values:

| Stock | Current Value |
| ----- | ------------- |
| Apple | 2000          |
| Meta  | 1000          |

Differences:

| Stock | Difference |
| ----- | ---------- |
| Apple | +500       |
| Meta  | -500       |

Meaning:

* Apple has **$500 too much → SELL**
* Meta has **$500 too little → BUY**

---

# 5. What the classes should represent

The problem says:

> Construct a simple Portfolio class that has a collection of Stocks.

So we need two objects.

---

# Stock class

Represents **one company stock**.

It should know:

```
Stock
 - symbol (META, AAPL)
 - number_of_shares
 - current_price
```

Method:

```
getCurrentPrice()
```

Returns the latest price.

---

# Portfolio class

Represents **the user’s investments**.

It should store:

```
Portfolio
 - stocks_owned
 - target_allocation
```

Example:

```
stocks_owned:
   AAPL -> 10 shares
   META -> 5 shares

target_allocation:
   AAPL -> 60%
   META -> 40%
```

---

# 6. What the rebalance() method does

The method should:

1. Compute **current value of each stock**
2. Compute **total portfolio value**
3. Compute **target value per stock**
4. Compare current vs target
5. Return **buy/sell instructions**

---

# Step-by-step algorithm

### Step 1 — calculate current stock values

```
stock_value = shares * price
```

---

### Step 2 — calculate portfolio total

```
total_value = sum(all stock values)
```

---

### Step 3 — calculate target value per stock

```
target_value = total_value * allocation_percentage
```

---

### Step 4 — compare target vs current

```
difference = target_value - current_value
```

If:

```
difference > 0 → BUY
difference < 0 → SELL
```

---

# 7. Pseudocode solution

### Stock class

```pseudo
class Stock

    symbol
    shares
    current_price

    function getCurrentPrice():
        return current_price

    function getValue():
        return shares * current_price
```

---

### Portfolio class

```pseudo
class Portfolio

    stocks_owned           // map: symbol -> Stock
    target_allocation      // map: symbol -> percentage
```

Example:

```
stocks_owned:
   AAPL -> Stock object
   META -> Stock object

target_allocation:
   AAPL -> 0.6
   META -> 0.4
```

---

### Rebalance method

```pseudo
function rebalance()

    total_value = 0

    # Step 1: compute total portfolio value
    for each stock in stocks_owned:
        total_value += stock.getValue()

    actions = []

    # Step 2: determine buy/sell amounts
    for each symbol in target_allocation:

        stock = stocks_owned[symbol]

        current_value = stock.getValue()

        target_value = total_value * target_allocation[symbol]

        difference = target_value - current_value

        if difference > 0:
            actions.add("BUY $" + difference + " of " + symbol)

        else if difference < 0:
            actions.add("SELL $" + abs(difference) + " of " + symbol)

    return actions
```

---

# 8. Example output

```
Portfolio Rebalance Result

SELL $500 of AAPL
BUY $500 of META
```

---

# 9. What the interviewer is actually testing

This problem is mostly about:

**1️⃣ Object-Oriented Design**

* Stock class
* Portfolio class
* responsibilities of each

**2️⃣ Data structures**

* maps / dictionaries
* collections

**3️⃣ Algorithmic thinking**

* calculating totals
* comparing targets

**4️⃣ Code clarity**

* comments
* readable logic

---

If you'd like, I can also show:

* **A clean interview-quality implementation (Java / Python / TypeScript)**
* **The optimal OOP design interviewers expect (with extensibility)**
* **Common mistakes candidates make in this question**.
