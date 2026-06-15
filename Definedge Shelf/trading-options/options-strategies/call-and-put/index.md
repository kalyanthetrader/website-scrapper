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

## Call and Put Options Strategies

by **PRASHANT SHAH** -

**Payoff graphs**

We discussed that the initial investment is less when we buy option contract. We can plot payoff chart of any option position and check our risk-reward levels for the position.

Check the below image of Nifty Option price.

![Nifty Option Price Image](./images/image-284.png)

A = Spot price of Nifty (cash segment).

B = Future price of Nifty. It is trading at premium.

C = Lot size is 50.

D = Expiry date of the contract.

E = Strike price.

F = CE is Call Option. Nifty price is lesser than the strike price hence this is an OTM option.

G = Let’s assume we are buying the Call Option.

H = Assume we are buying 1 lot.

I = Option premium price at which it is trading is 211.30.

Our investment will be premium price x Lot size.

211.30 x 50 = 10,565/-.

Since, we are buying the Option, we have discussed that the maximum risk will be our investment. Hence, our maximum loss in this case will be 10,565/-.

**Break-even**

When will we be making money in the above position?

When the premium price will increase above our investment price.

Our investment is 211.30.

Strike price is 16800.

If price goes above 16800 plus 211.30, then our position will start making money.

Hence, formula for break-even price for the Call option is:

Strike price + premium price purchase.

16800 + 211.30 = 17011.30 in above position.

We will start making money in the long call option position when price expires above the break-even price.

We can plot payoff graph of this trade that will show us maximum risk and how we benefit if the expiry price happens to be above the strike price.

See the below payoff graph of the above position.

![Break Even Image](./images/image-285.png)

Investment in this trade is Rs.10,565.

A = Profit and loss amount as per the movement in the price of Nifty.

B = Current price.

C = Graph showing that the investment will be zero if the price expires below the strike price.

D = The price positions below the break-even price where investment will be zero.

E = Break-even price. The options position will be in Profit above this price.

F = The price positions above the break-even price where investment will start performing.

G = The profit graph. The profits will be more if price closes higher.

This graph is an easy visual presentation that shows us that how much will be our profit and loss with respect to the expiry price.

See below table that shows numbers for easy reference:

![Strategy Position Image](./images/image-286.png)

In the Opstra platform, you can see the table and pay-off-graph together.

![Payoff Chart Image](./images/image-287.png)

So, the pay-off-graph for buying the call-option will always be like the image shown below.

![Call Buy Payoff Image](./images/image-288.png)

Since the maximum risk is limited (up to the amount invested) and maximum profit is unlimited, the pay-off-graph of buying the call option looks like shown in above image.

Can you imagine, how will Put buy payoff chart look like?

See, below image.

![Put Buy Payoff Image](./images/image-289.png)

If price starts falling, the profit for buying the put option starts increasing.

See below example

![OTM Position Image](./images/image-290.png)

It is a Put option of 16000 strike price that is traded at 132. Nifty price is higher than that hence it is an OTM option.

The investment in trade is lot size x premium price.

50 x 132 = 6600.

The formula to calculate the break-even price is strike price minus premium price purchased.

Strike price - premium price purchase.

16000 - 132 = 15868

We will make money if price falls below the break-even price of 15868.

Below is a payoff graph of above position.

![Strike Price Image](./images/image-291.png)

So far, we have discussed buying Calls and Puts and their payoff graphs.

You must also bear in mind that the Option premium price also depends on the time remaining for the expiry of the options contract. This is because, where the price closes on the expiry day will decide if the options you bought will end up as ATM, ITM or OTM.

If your strike price is not ITM and expiry day is approaching, the chances of position becoming ITM reduces. Hence, Option premium will reduce.

If you understand the game of cricket, you must have heard of the asking run-rate when a team is chasing the score. Assuming if a team has to score 100 runs in 20 overs, the possibilities of the team scoring these runs is high. But if the runs are not being scored and overs remaining begins to reduce, the situation becomes difficult for the chasing team. If only fewer overs are left and there are lots of runs to be scored, then the chances are very less for the chasing team to win. The team will have to play very aggressively to win the match.

Similarly, the Option premium will reduce as we progress towards the contract expiry.

Let’s say SSK is trading at 100 at the beginning of June which is the near month expiry. I am bullish and expect the price to reach 110 and the expiry is some distance away. I wish to bet on the possibility of price reaching 110 by expiry day. Even though the premium may be high I decide pay the high premium. Let’s say premium is ₹5 which I am okay to risk.

Suppose the price is still trading near 101 on 10th June. I am doubtful and worried why it not moving but there is still some time left until expiry. Hence I would like to bet on this possibility but premium would now drop to ₹3.50.

Suppose the price is near 100 on 25th June. Now, I am sceptical. It would be nothing short of a miracle for the price to close above 110 before expiry date. I would not like to pay too much premium now. I might probably just willing to pay ₹0.50 to take a chance.

Hence, the premium reduced even when price is trading at the same level. Had you bought that position in cash or Future, you would remain at breakeven but you are losing when you bought the call Option. What was the reason behind this difference? It is nothing but the time to expiry.

That means, the Option price has this time element built-in as well.

We will come back to this discussion when we will discuss Option Greeks.

When price of SSK is at 100, the call option strike price of 95 should be above ₹5. It is In-the-money by ₹5 hence that’s a price premium that we must pay. The chances of it expiring ITM only are high so there will be some extra premium. Let’s say premium of this Option is ₹7.

₹5 out of this ₹7 is known as Intrinsic value of this Option premium and ₹2 is known as extrinsic value.

Simply stated,

Price of the underlying - strike price = Intrinsic value (For Call Options)

and

Intrinsic value + Extrinsic value = Option price

But you must understand another key aspect here.

Any premium that we pay for strike price above 100 is purely a time element, isn’t it? Have a look at the table below.

![](./images/call-put.png)

The extrinsic value is more of an expectation. It could be based on some expected news or analysis or simply a guess work. But the premium-value that ATM and OTM options get is based on the possibility of them expiring as ITM. This is known as the extrinsic value of the option premium.

While dealing with options, avoid buying deep OTM options. Look for ITM, ATM or near OTM strike option. Buying far OTM option is purely a gamble, and there is a high probability of premium erosion in these options.

**Time: Enemy or Friend?**

You must have understood by now that Option premium reduces as we are approaching expiry. That means every passing day or minute is impacting the Option premium.

![Option Premium Image](./images/image-293.png)

In other words, the extrinsic value is constantly reducing. The premium can increase only because of the price moving in underlying.

If extrinsic value is constantly reducing, the Options that we buy would steadily lose value. In essence, time becomes enemy of the Option buyer.

Remember every Option buyer has a counter-party seller. In derivatives, we can short sell the instruments. We can also sell the Call or Put option even if we don’t have that position. Meaning, we can short-sell Call and Put options. This shorting of Options is known as Writing an Option contract.

Writing a call means short selling the Call option. Writing the put option means short selling the Put option.

When we buy the Option, we have to pay the premium. Premium gets debited from your account. That premium goes to the seller of the Option. When you write the Option, you receive the premium. The premium gets credited to your account.

For example, let us assume that you sold the SSK Call option of strike price 100 at a premium price of ₹5. If the price of underlying does not move and remains at 100 till the mid of the month, the premium price may drop to say ₹2.5. If you now choose to buy that Call Option, then your transaction gets squared off. You have earned a profit of 2.5 points. If you wait till expiry and the price of underlying did not move much (The Option expires Out of-the-money), the premium becomes zero and you will end up making a profit of 5 points.

Hence, when your view is not bullish, you can write the call. When your view is bearish, you can buy Put. There is a risk of extrinsic value, but that risk is limited. If you think that price may fall or it will remain in a range, you may choose to write the call.

When you buy Option, your risk is limited, and the profit potential is unlimited. When you write the Option, your profit is limited but risk is unlimited. You profit is only limited to the premium you receive.

When you buy Option, your investment and the risk is the premium you paid. When you sell Option, you have to pay the margin for that position. The margin for options writing would be similar to the margins applicable for the future contract of that instrument. Hence, your capital requirement to write options will be higher compared to buying the Options.

Let’s assume we are selling 16800 Call Option of Nifty when it is trading at 16368.20.

![Nifty Call Option Image](./images/image-294.png)

The premium we received is 144.75. The lot size is 50.

Therefore, the total premium received is 7237.50/- , or roughly 7238/-.

The payoff graph looks like below.

![Payoff Graph Profit](./images/image-295.png)

Maximum profit you make in this position is capped at the premium received. In the above example, the premium received is 7238. The total investment for writing this Option is 91819/-. It is the margin applicable to trade Nifty futures. Hence the max profit potential is 7.88%.

Profit potential / Total investment = Max profit percentage.

7238 / 91819 = 7.88%.

The Payoff graph for options writing will be the exact opposite of buying the call option. The position will be profitable if the price either remains in a range or declines. The position will start losing if the price moves up.

In the above example, we have written the call option of 16800 strike price and received premium price of Rs. 144/-.

Calculate, what will be the premium price of 16800 strike price if price expires at 16800. The premium price of the 16,800-strike call option would be zero. Hence the position will be profitable. Max profit will get materialised in a scenario where the price expires at or below 16800.

If the price closes at 16900 on expiry day, the premium price of the call Option would be ₹100. In that case we have to pay ₹100 back and position will make a profit of ₹44 but it will still yield some profit.

Have a look at the below table.

![Call Premium at Expiry](./images/image-24.png)

The position would make profit if price expired at or below the strike price. In other words, the options writing position would be profitable if the strike price at expiry end up as an OTM strike.

The profit potential reduces when the price expires above the strike price but the position will still be profitable. The position will turn into a losing one when the price goes above the premium paid points above strike price. Hence that becomes our breakeven point.

Here is the calculation of the breakeven point for writing a call option:

Strike price + premium received

In our example, 16944 (16800 + 144) would be the breakeven price for the above position.

If the price expires above it, we lose the money. The above table explains the concept.

If the expiry price happens at 17500, the option price premium of 16800 strike price on the day of expiry would be 700 points. We will have to pay a premium of ₹700. We have received the premium price of ₹144, hence the loss in the position would ₹556.

The exact opposite of buying a call, is writing a put.

When you expect the price will not go down, it will remain more or less in a tight range, you can then choose to write put option.

All other aspects related to premium, margin and payoff remains the same irrespective of whether you write call or Put Option. You will receive the premium on writing the put option, and you will have to pay the margin for writing the put option.

You make money if put Option expires OTM.

Have a look at the below example.

Let’s say we write Put Option of 16000 strike price trading at ₹180.25 premium price when the Nifty is trading at 16381.90.

It is an OTM strike price Put.

![Put Option Image](./images/image-297.png)

Total premium received is 9012.50 (180.25 x 50). It is a maximum profit that we can earn in this position. Margin to be paid is 75,625 hence the return potential is 11.92% (9012.50 / 75625 x 100).

If the price remains above 16000, the position will be profitable. The position will start losing some profits below 16000 and it will turn a loser if the price falls below 15820.

The breakeven formula for writing the Put option is: Strike price – premium price received.

Therefore, it is 15820 (16000 – 180) will be the breakeven value in this case.

This is how the payoff graph will look like.

![Writing Put Option Graph](./images/image-298.png)

The payoff graph of writing Put option will be the exact opposite of buying a Put Option. The max profit is 9012 and the maximum loss is unlimited. The position will start losing if the price falls below the breakeven level of 15820.

Let us take a quick look at the advantages and disadvantages of buying and writing Options.

When you buy Option:

- The risk is limited
- The investment is less
- Profit potential is maximum
- But, time is your enemy; you make money only when your view plays out before the expiry

When you write Option:

- Profit is limited
- Risk is unlimited
- Investment or margin requirement is high
- Time is your friend; you make money even if price doesn’t move.

You have two options when your market view is bullish:

- Buy Call Option (Debit strategy, you pay premium).
- Write Put Option (Credit strategy, you receive premium)

You have two options when your market view is bearish:

- Buy Put Option (Debit strategy, you pay premium)
- Write Call Option (Credit strategy, you receive premium)

Try to internalise the payoff graphs of buying and writing Call and Put Options before proceeding further.

![Buying & writing call & put option](./images/image-299.png)

The Payoff graphs is a visual representation of the investment and reward in the Options positions.

I recommend you read this chapter again and understand the payoff graphs for buying and writing Call and Put Options. If you have understood this well, you are in a good position to understand Options trading strategies.

Try to understand and internalise the following before proceeding further.

- If the price rises, the call option buyer and put option writer will benefit.
- If the price falls, the put option buyer and the call option writer will benefit.
- If the market remains in a range, the call option writer and put option writers will benefit.
- If the price rises, put option buyer and call option writer will lose money.
- If the price goes down, the call option buyer and put option writer will lose.
- If price remains in a range, call option buyer and put option buyer will lose.
- If market moves are strong, options writer in the opposite direction will lose heavily and option buyer in the same direction will earn handsome profits.
- If market doesn’t move at all, option buyer will lose, and option writers will earn.

Imagine a few examples and practice each of the above statement. Understanding the above concepts is essential to gain better understanding of Options trading strategies.

[Previous](../../oi-pcr/option-chain-analysis/index.md)

[Next](../../option-greeks/delta-%e2%88%86/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_ad60jv.jpg)

Label

{}\[+\]

![Meenalochani .](./images/3a6323f67b35f2f49627b060ab35cac6f542e0e5c001de0390b4e893f98510a7)

Label

{}\[+\]

5 Comments

Oldest

NewestMost Voted

Inline Feedbacks

View all comments

![trackback](./images/trackback.png)

Butterfly Options Strategy \| Definedge Securities Shelf

2 years ago

\[…\] other important Option Strategies like – Calendar Spread Options, Call and Put Options Strategies, Diagonal Spread Options Strategy, and \[…\]

0

Reply

![trackback](./images/trackback.png)

Options Payoff Analysis \| Definedge Securities Shelf

2 years ago

\[…\] other important Option Strategies like – Calendar Spread Options, Call and Put Options Strategies, Diagonal Spread Options Strategy, and \[…\]

0

Reply

![trackback](./images/trackback.png)

Straddle & Strangle Options Strategies \| Definedge Securities

2 years ago

\[…\] the call and put option of the same strike price is known as a long straddle \[…\]

0

Reply

![trackback](./images/trackback.png)

Vertical Spreads - Debit \| Options Strategy \| Definedge Securities Shelf

2 years ago

\[…\] other important Option Strategies like – Calendar Spread Options, Call and Put Options Strategies, Diagonal Spread Options Strategy, and \[…\]

0

Reply

![trackback](./images/trackback.png)

Synthetic Options Strategy \| Definedge Securities Shelf

2 years ago

\[…\] buy 15400 Call Option trading at 195.55 and Sell 15400 Put Option trading at \[…\]

0

Reply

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