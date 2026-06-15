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

## Option Greeks – Summary

by **PRASHANT SHAH** -

**Greeks**

Calculation of Greeks is possible in options only because of the following important properties of options:

- There is a fixed time to maturity for contracts
- There are CE and PE options which behave differently
- There are multiple strike prices in options for the underlying - Moneyness
- ITM and ATM options become zero upon expiration

The Greeks are extremely useful to evaluate the positions and take necessary steps. Particularly for multi-leg and complex strategies, Greeks can help you to know how price, time and volatility will affect your strategy. You can take necessary steps with changing market conditions.

On a broad level, option premiums have three components:

- Price
- Time
- Volatility

Sensitivity of Option premium towards price is measured by Delta and Gamma, Time by Theta and Volatility by Vega.

We have discussed Delta, Gamma, Theta, and Vega option Greeks. Let’s quickly have a recap.

**Delta**

- Shows the change in option price for every 1-point increase in price
- Shows your directional exposure to the underlying, your share in the underlying
- Shows the probability of an option expiring in-the-money
- Moves between -1 to 1 or -100 to 100.
- Positive for calls, negative for puts.
- Positive delta is bullish exposure and negative delta is bearish exposure to the underlying
- Shows the moneyness of the option - 50% at ATM, more exposure at ITM, and less at OTM.

**Gamma**

- Shows the change in delta for every 1-point change in price
- When you are long in options, you have positive Gamma
- When you are short in options, you have negative Gamma
- When you have a neutral position, Gamma will be near zero
- Large Gamma shows you a directional risk
- High in ATM and during the last week of expiry

**Theta**

- Shows how much Option will lose each day.
- When you are long on options, you have negative theta
- When you are short on options, you have positive theta
- Theta is higher for ATM options

**Vega**

- Shows the change in option premium if volatility changes by 1%
- When you are long in options, you have positive Vega.
- When you are short on options, you have negative Vega
- If Vega is positive, you are long volatility, and you will gain from the increase in volatility.
- If Vega is negative, you are short volatility, so you will benefit from a decrease in volatility.
- ATM options have high Vega

The knowledge of Greek can help you manage your option positions.

Now when you have knowledge about Greeks, see if you can relate to the below statements:

- A long options strategy with a bullish bias will have positive delta, positive Gamma, negative Theta, and positive Vega.
- A long options strategy with a bearish bias will have negative delta, positive Gamma, negative Theta, and positive Vega.
- A short options strategy with a bullish bias will have positive delta, negative Gamma, positive Theta, and negative Vega.
- A short options strategy with a bearish bias will have negative delta, negative Gamma, positive Theta, and negative Vega.

**Theta - Gamma**

Gamma and Theta are like Tom and Jerry. They can never be friends.

![](./images/image-213.png)

Gamma and Theta have an inverse relationship.

Short positions have positive theta and negative gamma. Long positions have negative theta and positive gamma.

You make money as time passes when theta is positive. You make money when the underlying moves in your favour when Gamma is positive and losses are slow when the underlying moves against your position. Gamma would be negative when the situation was reversed.

With this knowledge, you can check the positional Greeks and get to know the nature of the strategy.

The payoff graph shows your risk-reward ratio and your breakeven points. Whether you are long or short volatility, how time decay will affect you, what is your directional exposure, how your strategies will behave in different market situations - you can get an idea of all these when you check the Greeks of your strategy. The combination of both can help you trade and manage your options strategies very effectively.

Time to expiry is also important while initiating strategies. Options premiums lose their extrinsic value as expiry approaches. Options have a high theta and extrinsic value during the initial period of expiry.

The Greeks also depend on the Moneyness of the Options. They are not constant at any given strike price. Below is how ITM, ATM and OTM properties with respect to Option Greeks.

**ITM**

- Intrinsic and Extrinsic value
- Between 50 and 100 Delta for Call Options, -50 to -100 for Put Options
- Gamma is low unless volatility is high
- Deep ITMs have higher Delta and lower Gamma
- Low Theta
- Low Vega unless volatility is high
- More sensitive to Vega

**ATM**

- High Extrinsic value
- 50 Delta for Call Options, -50 for Put options
- Gamma is high unless volatility is high
- High Theta
- High Vega

**OTM**

- Extrinsic value
- 0 to 50 for Call Options, 0 to -50 for Put options
- Gamma is low unless volatility is high
- Far OTMs have lower Delta and lower Gamma
- Low theta, but high in percentage terms (compared to total premium)
- Low Vega unless volatility is high, high Vega in percentage terms
- More sensitive to Vega

All options have positive Vega and negative theta. Gamma of ATM options would be high as expiry draws closer. Vega of ATM strike prices remains the same during high volatility. When volatility declines, the Vega of far OTM and deep ITM strike prices fall while ATM stays more or less same. Theta increases when there is high volatility.

The extrinsic value of the Option is the function of Theta and Vega.

When you are shorting options, you must look for high Theta, high Vega, and low Delta. Delta of less than 25 or 30 is better if you are shorting options. Higher than that will bring you closer to ATM, which is high on Gamma.

When you are buying options, you must look for high Gamma and have a view on momentum and volatility.

With the above knowledge, let's see what Greeks would do with a simple Long and Short of Call and Put.

**Long** **Call**

Below is an example of Buying Nifty 15800 strike price Call.

![](./images/image-214.png)

Long in Options with bullish bias. Below are the traits.

- Positive Delta
- Negative Theta
- Positive Gamma
- Positive Vega

**Long Put**

Below is an example of Buying Nifty 15800 strike price Put.

![](./images/image-215.png)

Long in Options with bearish bias. Below are the traits.

- Negative Delta
- Negative Theta
- Positive Gamma
- Positive Vega

**Short Call**

Below is an example of Shorting Nifty 15800 strike price Call.

![](./images/image-216.png)

Short in Options with bearish bias. Below are the traits.

- Negative Delta
- Positive Theta
- Negative Gamma
- Negative Vega

**Short Put**

Below is an example of Shorting Nifty 15800 strike price Put.

![](./images/image-217.png)

Short in Options with bullish bias. Below are the traits.

- Positive Delta
- Positive Theta
- Negative Gamma
- Negative Vega

These total position Greeks are a very useful tool. They tell you about the risk you are exposed to and how you should treat your strategies in different market conditions.

For example, in a covered call strategy your delta and theta are positive, and Vega is negative. That tells you that the position will gain if the underlying moves up. It will gain as time goes by, and it will lose if IV increases.

The Greeks and an understanding of moneyness should improve your general understanding of trading options. Don’t get stuck in jargon. Things are not as complicated as they sound using jargon.

Sometimes options traders avoid Greeks because they believe they are too complicated. Their calculations are complex but software like Opstra does that job. From a trading perspective, your focus should be on understanding them which is not that difficult. In fact, it can make your option trading very effective and take it to the next level.

Many traders who don’t follow the Greeks will take decisions solely based on option premium or payoff graphs. That’s fine. But if you are trading solely on premiums – they depend on volatility, days remaining for expiry and other factors. If a strategy is initiated only based on the amount of premium, then it can prove misleading. The premium of ATM strike price can be 100, 150 or 200. However, the Delta of ATM will always be close to 50. Deciding based on Delta will help you choose the right strikes.

Due to my tendency to follow trends, I stayed away from strategies and spreads initially. If the market has given a 100-point move, why settle for less than that? But strategies also protect us from adverse events and overnight risk. Option strategies are mathematical probabilities that help you handle different market situations. Over time, you can end up making better returns than undefined risk strategies.

Trend following is a different approach and there could be a separate book for it. However, your knowledge of trend identification can help you determine option strategies effectively. It can work in your favour. We will discuss more about this in later chapters.

When IVs are high, the options are expensive. When IV is low, delta becomes slower for deep ITM and OTM options because the rate at which option premiums are moving is low.

Usually, high IV conditions favor short-term options, but other factors should be supportive. It is favourable if theta is high because there is a possibility of a higher fall in premiums. Usually, a high IV means fear is high. When Put IV is greater than Call IV (Reverse volatility skew), there is fear that the market will fall. Hence, if Vega (IV) increases, it can be nullified by negative delta (bearish positions). There is a value to fear. While shorting options, look for options having high IV, Low delta and High theta. You can short them at the start of the next expiry or during the last few hours of the current expiry.

So, decide option strategies based on market view. Their characteristics and features based on Greeks.

Now that you understand Greeks, you can treat your options strategies better. Let’s revisit the options strategies and discuss them using Greeks.

[Previous](../vega/index.md)

[Next](../../revisiting-the-strategies/revisiting-the-strategies/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_mt9xbi.jpg)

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