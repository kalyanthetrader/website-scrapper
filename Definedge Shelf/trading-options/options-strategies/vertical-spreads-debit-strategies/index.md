[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Everything about Trading Options

- [Index(0)](../../../category/trading-options/index-trading-options/index.md)
- [Introduction(3)](../../../category/trading-options/introduction-trading-options/index.md)
- [Options Strategies(11)](../../../category/trading-options/options-strategies/index.md)
- [Different Indicators of Volatility(2)](../../../category/trading-options/volatility/index.md)
- [Options Greeks(5)](../../../category/trading-options/option-greeks/index.md)
- [Revisiting the Strategies(4)](../../../category/trading-options/revisiting-the-strategies/index.md)
- [Open Interest & Option Chain(2)](../../../category/trading-options/oi-pcr/index.md)
- [Options with Technical analysis(1)](../../../category/trading-options/options-with-technical-analysis/index.md)
- [Q&A with Author(0)](../../../knowledge-section/index.md)

## Vertical Spreads – Debit Strategies

by **PRASHANT SHAH** -

Spreads help us to take advantage of the nature of each option position and help us to create positions based on your market views.

When your view of the market is not very strong. Let's say you're bullish but unsure about it. Not very bullish. Bearish but not very bearish. Often, we come across this kind of situation. You see a stock that is bullish based on a technical or fundamental analysis. However, you're unsure about certain factors and there is some nervousness. We can take advantage of option strategies in such situations.

Spread is a method of designing a strategy based on two-option strike prices. The difference between the strike prices is known as a spread.

![Vertical Spreads - Debit Strategies ](./images/image-69.png)

Spreads are executed for the same underlying and the same expiration are known as vertical spreads.

Let’s discuss it.

### **Bull Call Spread - Debit**

This strategy is useful when you are semi-bullish or moderately bullish on the market. You want to buy but also want some protection.

Instead of buying stock, you can buy call. We discussed that buying a ITM call option is almost like buying a future.

Buying call or put has the disadvantage of time decay. Option premiums lose value as expiry draws closer. Options strategies can help us address this issue.

Let's say we are bullish and we buy ITM call options to limit risk. I want to protect my positions. I am not sure whether the price will move up. I believe it may move up a bit or remain in a range but I do not expect it to go down. In this situation, I can protect my position by writing calls.

For writing calls, OTM options are better since if the price remains in a range, I can take advantage of that premium. The premium of ITM option will be high and the premium of OTM option will be less. So, the premium that I will pay will be more than the premium I receive. So, the net receivable will be in debit. This strategy is known as the Bull Call Spread.

### **Bull Call Spread: Buy ITM Call & Sell OTM Call**

Buy premium > Sell premium = Net debit

Therefore, this strategy is also known as the Call Debit spread.

See the below example.

Nifty is trading near 15640.

Let’s buy 15500 CE (ITM) trading at 352.60 and write 16000 CE (OTM) trading at 113.75.

![Bull Call Spread Debit](./images/image-70.png)

The spread is the difference between the strike prices. We have selected 15500 CE and 16000 CE; hence the spread is 500 points (16000 – 15500).

Premium paid = 352.60

Premium received = 113.75

Net debit points = 238.85 (352.60 – 113.75)

Net debit amount = 11942.50 (238.85 x 50)

This total debit amount is a maximum loss that you will make in the strategy.

Always remember that whenever there is a net debit in a strategy (net premium paid), it is the maximum loss you will incur. When there is a net credit (net premium received), it represents the maximum profit you will make with that strategy.

Maximum loss in the above strategy is Rs.11942/-. The profit is also capped since we have written the call at the higher strike price. We will lose the OTM CE option if the price moves very high.

We have written the call of 16000 at 113.75, hence we will lose on this leg if price moves above 16113.75, but we also have bought 15500 CE at 352.60. We will lose on this position if market falls below 15500. If price rises above 15852.60 (15500 + 352.60), profit will be higher. It is not unlimited because we have written a higher strike price. So, it sounds confusing to know when the position will become profitable, what is the breakeven point.

The logic is to look at net premium. We have paid net 238.85 points, round number 239 The formula to derive the breakeven price in this situation is to add the net premium we paid to the lower (ITM) strike price.

15500 + 238.85 = 15738.85 (Round 15739).

Software does it, but you must know the formula.

What would be the maximum profit?

Study below table. It shows the profit or loss in the above position assuming different expiry price levels.

![](./images/image.png)

If you check the right most column, the loss is capped at 11943 as per our discussion. But profit is capped at 13058. It is basically a difference between the net premium we gain on the expiry and the net premium we paid.

Hence, the formula to derive the maximum profit in the spread is:

Spread - Net premium received.

Spread in above case is 500 points and the net premium we received is 238.85 points.

500 - 238.85 = 261.15.

Hence, maximum profit in the strategy would be 13057.50 (261.15 x 50).

Below is a pay-off graph of the strategy discussed above.

![Maximum Profit Strategy](./images/image-72.png)

Since there is a very small net margin we have to pay in the spreads in comparison to futures contracts, there is a high probability of risk as well as a high return on investment.

Check the shape of the payoff graph. In the previous chapter, we discussed how to read a payoff graph. You can understand the nature of the strategy by studying the payoff graph.

![Limited Profit & Loss Graph](./images/image-73.png)

The pay-off graph shows that the loss is limited and profit is also limited.

Opposite of Bull Call spread is Bear Put spread.

### **Bear Put Spread - Debit**

If your view of the market is semi-bearish, meaning you think it will not go up, go down to some extent, or remain in a range, then you can trade the Bear put spread strategy.

###### **Bear Put Spread: Buy ITM Put & Sell OTM Put.**

See below example.

Nifty is near 15500. We buy 15800 PE (ITM) trading at 435.35 and Sell 15200 PE (OTM) trading at 159.60.

![Bear Put Spread Debit](./images/image-74.png)

Spread size = 600 (15800 – 15200)

Total premium paid = 275.75 (435.35 – 159.60)

Therefore, Maximum loss = 13787.50 (275.75 x 50)

The formula for calculating maximum profit in the Bear put spread is same as Bull call spread:

Spread size – total premium paid

Hence, maximum profit in the above strategy would be 16212 ((600 – 275.75) x 50).

Formula to calculate breakeven in this strategy is:

Higher strike-price (ITM PE) – total premium paid

In this case, it would be 15524.25 (15800 – 275.75).

See below payoff graph.

![Inverse Bull Call Spread](./images/image-75.png)

The payoff graph for the strategy is the inverse of the Bull call spread because we are trading Puts. A horizontal line above the middle line shows that profit is limited and a horizontal line below the middle line shows that loss is limited.

In the bull call or bear put spreads, if the OTM strike price premium is too less, you can write a greater number of OTM options.

Bull call and bear put are debit spreads. In these strategies, both profit and loss are well-defined and limited. It is a useful strategy in normal market situations when your view is semi-bullish or semi-bearish.

If you usually trade debit spreads, try to look for strategies with a risk reward ratio of at least 1:2 or 1:1.5. For example, if the max risk is 1000, the max profit in the strategy should be more than 1500. That will improve the chances of profit in the overall portfolio over time.

We are selecting the same expiry and the same underlying. Hence, these spreads are also known as vertical spreads. A vertical spread is created when we create a spread with the same expiration and underlying.

You can also buy ATM Call or Put instead of ITM for the debit spread. Some traders also buy OTM options for the spread. These variations are fine as long as you understand what you are doing.

A crucial property of debit spreads is that they minimize the risk associated with long options.

We discussed buying ITM and Selling OTM option for spread that becomes net debit spread. The reverse of it will become credit spread.

Explore other important [Option Strategies](../../../category/trading-options/options-strategies/index.md) like - [Calendar Spread Options](../calendar-spread-options-strategy/index.md), [Call and Put Options Strategies](../call-and-put/index.md), [Diagonal Spread Options Strategy](../diagonal-spread/index.md), and more.

[Previous](../payoff-analysis/index.md)

[Next](../vertical-spreads-credit-strategies/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_3ph6nd.jpg)

Label

{}\[+\]

![Meenalochani .](./images/3a6323f67b35f2f49627b060ab35cac6f542e0e5c001de0390b4e893f98510a7)

Label

{}\[+\]

0 Comments

Oldest

NewestMost Voted

Inline Feedbacks

View all comments

[Facebook](../../../index.md) [LinkedIn](../../../index.md) [WhatsApp](../../../index.md) [Twitter](../../../index.md)

Insert

Insert/edit link

Close

Enter the destination URL

URL

Link Text

Open link in a new tab

Or link to existing content

Search

_No search term specified. Showing recent items._ _Search or use up and down arrow keys to select an item._

Cancel

Copyright 2025 by Definedge. All Rights Reserved.

![Latest Updates](./images/recents.png)

Recently added/updated topics

Latest Updates

- [Affordability Patterns](../../../point-figure-chart/basic-pattern-point-figure-chart/affordability-patterns/index.md)
- [Trading Column Reversal](../../../point-figure-chart/advanced-patterns-point-figure-chart/trading-column-reversal/index.md)
- [Pullback & Disparity](../../../indicators-simplified/momentum-oscillators-indicators/pullback-disparity/index.md)
- [Alligator indicator](../../../indicators-simplified/line-indicators-s-on-chart/alligator-indicator/index.md)
- [RDX Indicator](../../../indicators-simplified/momentum-oscillators-indicators/rdx-indicator/index.md)

Copy link

✓

Thanks for sharing!

Find any service

[AddToAny](https://www.addtoany.com/ "Share Buttons")

[More…](index.md)

A2A

Notifications

reCAPTCHA

Recaptcha requires verification.

protected by **reCAPTCHA**