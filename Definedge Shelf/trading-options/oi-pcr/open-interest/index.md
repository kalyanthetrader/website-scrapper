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

## Open Interest Analysis

by **PRASHANT SHAH** -

**Open Interest**

Let us first define Open Interest in order to understand how it can be analyzed.

We analyse volume when we trade stocks. We can analyse Volume and Open Interest when we look at derivatives contracts. Volume is simple to understand, it is the number of trades taking place in the security.

The concept of open interest is a bit different.

The Open Interest (OI) numbers can be seen on the screen, but they are often misunderstood.

Every seller has a buyer, and every buyer has a seller. These days it's all done online, so we don't even know who bought what we sold and who sold what we bought on the terminal. However, there is a counterparty to each transaction.

![](./images/image.png)

It was discussed that a derivative contract is formed when the terms of the contract are agreed upon by the buyer and seller.

Derivatives are contracts. When there is a buyer and a seller, a contract is formed. The bid price on the trading terminal is set by the buyer and the offer price is set by the seller. When both of these prices are in agreement, a contract is formed.

You have a contract with a seller when you buy. There is a buyer for your contract when you sell it. When the contract is open, you are interested in the stock. This is related to an open interest in stock. According to its name, open interest indicates the number of parties with open interests in the instrument. The interest here indicates that the trade is still active, therefore the party is interested in the trade.

Let’s discuss it with an example.

Assume that there are five traders in the market.

Blue, Orange, Purple, Green and Red. All these guys are interested in trading Nifty.

![](./images/image-1.png)

The Green wants to purchase one lot of Nifty at the start of expiration, and he is seeking a seller. He found that Red is bearish, and he is ready to sell.

![](./images/image-2.png)

Transaction happens. Green buys one lot of Nifty from Red. Red sells one lot of Nifty to Green.

Now there are two interested parties in this market. Green has a buy position; Red has a sell position. The number of open contracts is one. Hence, the Open interest is 1 in this case.

![](./images/image-3.png)

Blue, Orange, and Purple are just watching. They do not yet hold a position in the market.

Price of Nifty moves up. Green wants to sell his contract. Purple believes the price will move up further. He wants to buy it.

![](./images/image-4.png)

Green places offer. Purple bids.

There is a transaction between Green and Purple. Green sells his existing contract to purple, who buys it.

![](./images/image-5.png)

A new transaction occurs, but open interest remains the same. Because only the party of the existing contract shifted from Green to purple.

![](./images/image-6.png)

Volume increases, but open interest remains the same.

In the above case, the price increased and volume increased, but the open interest remained the same since the existing contract was shifted.

Purple and Red are the parties in the contract now. Blue, Orange and Green are not involved.

Now there is a new transaction between Blue and Orange. Price went up, so Blue wanted to buy, but Orange thought it wouldn't. He wants to short Nifty.

Blue buys 2 contracts and Orange sells 2 contracts of Nifty to him.

![](./images/image-7.png)

These are fresh transactions. 2 contracts are added to the Open interest and now total open interests increases to 3.

![](./images/image-8.png)

In this case, price went up, volume and open interest both increases since fresh parties participated in the transaction.

Purple, Red, Blue and Orange are parties having open positions.

Price goes down a bit. Orange wants to cover his short positions (buy). He is looking for the seller.

![](./images/image-9.png)

Green thinks markets have started going down and it will fall more. He decides to short sell them.

He agrees to short the contracts.

Orange buys two contracts and Green shorts 2 contracts. Party of existing contract shifted from Orange to Green.

Open Interest remains same.

![](./images/image-10.png)

In this case, price went down, volume increased but Open interest remained same since existing contracts were shifted.

![](./images/image-11.png)

Orange moves back to bench. Purple, Red, Blue and Green are interested parties.

Price goes down. Blue wants to sell his two contracts.

![](./images/image-12.png)

Red wants to cover his short position so he came forward to buy. Green also wants to cover one of his two contracts.

![](./images/image-13.png)

Transaction happened for two contracts, but existing contracts got closed. Open Interest declines to 1 in this case.

![](./images/A15-1024x608.png)

In this case, the price decreased and the open interest decreased.

It is my hope that you have gained a better understanding of how Open Interest is calculated.

In a nutshell,

Below is how open interest is calculated:

- When a new contract takes place, open interest increases.
- When an existing contract is closed by any party, the contract is just shifted to another party. Hence, the open interest remains the same.
- When both parties close the contract, the open interest will decline.

**Interpretation**

Below is a table that broadly captures how open interest is interpreted.

Price and open interest analysis

![](./images/image-15.png)

When price and open interest are increasing, it shows new bullish contracts are being opened as the price rises. It is a long build-up.

![](./images/image-16.png)

When the price is declining but open interest is increasing, it means new bearish contracts are being opened. it is a short build-up.

![](./images/image-17.png)

When the price is increasing but open interest is decreasing, it means that current bearish contracts are being closed. It is short covering.

![](./images/image-18.png)

If price is reducing and open interest is also reducing, it means that current bullish contracts are being closed, it is a long unwinding.

![](./images/image-19.png)

This is the basic interpretation of price and OI data. In addition to the above criteria, we may be able to perform other types of analysis on instruments filtered accordingly.

The Open Interest buildup can be a useful tool for analysing market trends.

When the overall market trend is bullish, more stocks will be bullish. Therefore, there should be a higher percentage of long build-ups. In a similar manner, the percentage of stocks with a short build-up should be higher on bearish days than on bullish days.

This analysis is bit debatable. A few points of price change in the positive direction turns a high OI into a long build-up. It would have been a short build-up if it had been a few points lower. Therefore, even a small change in price can have a significant impact on the OI analysis. Therefore, a significant change in price must be accompanied by a significant change in open interest in order to perform the Price - Open Interest analysis.

**Strike prices**

There is a difference in open interest between each instrument in Futures, and each strike price in Options. It will be different for each contract and expiration.

Each strike price in an option has a Call Option and a Put Option. The open interest for each option will be different.

Normally, big players and smart money write options because they do not have liquidity issues. Options are mostly bought by retail traders.

For example, there is a rise in Open interest at a particular strike price, let’s say at 17000 call option strike price of Nifty when it is trading at 16800. That means that the big players have written calls with a strike price of 17000. They see it as a big hurdle for Nifty hence that level is expected to act as resistance. One can argue why we assume they have written calls. If someone (big player) had no liquidity issue, he would not buy calls, he would buy futures and protect his position with put options. In the same way, if he is bearish, he will short future contracts and protect himself by buying calls. Therefore, if they have purchased calls, it is likely that they have shorted futures, which is a bearish indicator.

Therefore, if Open Interest of a Call option of a particular strike price increases, it indicates that big players have written options at that strike price. Price is expected to stay below it. As a result, it can act as resistance. By the same token, if open interest in Put options increases, big players will have written options at that strike price. It is possible to use that price level as a support.

In a nutshell,

·        Strike price where call open interest is high is expected to work as a resistance

·        Strike price at which put open interest is high is expected to work as a support

Price movement above a strike price where call open interest is high is a bullish event because there is a possibility of short covering. This will result in an increase in price. Conversely, price movement below a strike price where put open interest is high is a bearish breakout.

But remember that open interest fluctuates quickly, so you must adjust your strategy accordingly.

[Previous](../../introduction-trading-options/options/index.md)

[Next](../option-chain-analysis/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_j14ftd.jpg)

Label

{}\[+\]

![Meenalochani .](./images/3a6323f67b35f2f49627b060ab35cac6f542e0e5c001de0390b4e893f98510a7)

Label

{}\[+\]

3 Comments

Oldest

NewestMost Voted

Inline Feedbacks

View all comments

![Sumit KantiDas .](./images/img_9gi3bj.jpg)

Member

Sumit KantiDas .

3 years ago

Hi Prashant, You are a Great Teacher and asset of of our Trading/Investing Community. I have not so far found another teacher like you. I have just started learning from your lessons since 10th Dec 2022 and today 12 Dec, I have realized that your teaching style is really awesome. And no question on your depth of knowledge. Looking forward to learn more from you. – Sumit Das

0

Reply

![PRASHANT SHAH](./images/img_z0wny9.jpg)

Author

PRASHANT SHAH

3 years ago

Reply to
[Sumit KantiDas .](index.md)

Hi,

Thank you for your kind words. I am glad to know that you liked it.

Regards,

Prashant

1

Reply

![BALABHADRUNI RAMA SESHU NARAYANA RAO](./images/img_bz4p6k.jpg)

Member

BALABHADRUNI RAMA SESHU NARAYANA RAO

2 years ago

Hi Prashant, I am new to Shelf /Definedge. Today is my first day. I have been struggling with Open Interest Interpretations for the last few months with one Blog suggesting from Option Buyer standpoint and another Blog suggesting Option seller standpoint. For the first time you have explained with reference to Option Seller and Futures Position. This seems to explain the increase in open interest in three/ four strike prices away from Spot price and the the suggestion that those are Resistance levels and not support is outstanding interpretation.

Incase i have not understood the way it is intended, request anyone to help correct my understanding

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