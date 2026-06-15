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

## Theta in Option Greeks (Θ)

by **PRASHANT SHAH** -

It is easy for you to understand theta decay.

Let’s discuss another example of Dora Nifty.

![](./images/image-227.png)

Dora Nifty decided to run the race from 0 to 200 meters in 10 minutes. He was prepared for the race. When he started, he had a better chance of completing the race in 10 minutes.

He went till 50 in 2 mins. There was a better chance it would complete before 10 minutes.

It took him 6 minutes to reach 100. Now, it was less likely that he would finish it in 10 minutes.

![](./images/image-228.png)

He went till 150 in 8 minutes. Now his chances are even lower if he can complete it in 10 minutes.

![](./images/image-229.png)

Why were the chances reduced? The time was rapidly approaching and he appeared unable to reach his destination in time.

Time was getting shorter.

As we discussed, time is an enemy when you own options and a friend when you short them. The option premium loses value as the expiration date approaches. It is known as time decay.

Theta Greek measures this time decay. It measures how much change will occur in the option’s price with every changing day.

We discussed that Options’ value is a function of its intrinsic and extrinsic values.

![](./images/image-230.png)

Extrinsic value is also known as time value. As time passes, the time value portion of the option gradually depreciates until expiry. At expiration the time value becomes zero and the option value becomes exactly equal to the intrinsic value.

Theta value shows how much Option will lose each day.

If an option strike price is 50 today, the option premium will reduce even if the underlying price remains unchanged. That’s because of time decay.

If the option premium is Rs. 50/- today with Theta of 0.50. All things remain the same, the premium will be 49.50/- tomorrow. Theta shows how much the premium will lose with every passing day.

Assuming other conditions are constant, the more time left in the life of an option, the more valuable it is as there is more time for the underlying to make a move. As the life of the option decreases, so does the time value of the option. The rate at which the value of the option depreciates as time passes is called Theta or time-decay and denoted as θ.

See the below image.

![](./images/image-231.png)

Theta is -5 and the price of the underlying is 1000. Assuming all things remain the same including the price of the underlying, the option premium next day will be 95. Had theta been -10, the option premium next day would have been 90.

All options would lose value with each passing day; hence all options would have negative theta.

All long option positions would have negative theta. They will lose with the passing of time. When you buy naked options, you are negative in Theta. Short option positions would have positive theta. They will benefit from the passing time.

![](./images/image-232.png)

Theta hurts the long option positions due to time-value depreciation whereas it aids the short option positions because they gain with the passage of time. Theta can act as a double-edged sword and it can be a good thing or a bad thing depending on the option position.

In a nutshell, a long option position has a negative theta whereas a short option position has a positive theta.

Remember our discussion – time is your friend or enemy. It is an enemy if you are a buyer of the option (negative theta) and a friend if you are a seller of the option (positive theta).

When time to expiry is far, the theta would be reducing at a slower level. In later days of expiry, theta will start moving rapidly as expiry approaches nearby. Theta of at-the-money options would be most negative, and it would be at peak before expiry. When expiry is very near, the far OTM and deep ITM options have virtually no theta. There is very little time value left. ATM options have the most uncertainty, so they will have the most Theta left.

ATM options have highest extrinsic value hence highest theta.

- ITM = Intrinsic + Extrinsic
- ATM = Extrinsic
- OTM = Extrinsic

See below Option chain table in Opstra.

![](./images/image-233.png)

Let’s see some examples.

Nifty is trading near 15830. I bought 15850 CE. It is ATM option. Below are Greeks.

![](./images/image-234.png)

We have bought the Option; hence Theta is negative.

Theta is presented in decimals as shown above. It looks like below when decimals are not used.

![](./images/image-235.png)

Below is theta when if I buy 15500 PE.

![](./images/image-236.png)

Theta is negative since we have bought the option but less than the ATM option.

Below is theta when I sell 15000 CE instead of buying.

![](./images/image-237.png)

Theta is positive since we have sold the options.

Watching theta in rupee terms can give you a nice idea about how much your strategy will lose with every passing day assuming that other conditions remain the same.

See the below table.

![](./images/image-238.png)

For example, the 28JUL2022 expiry ATM option call (16000CE) has a theta of rupees -318.68. It means, at that instance, assuming other conditions remain constant, the option loses the value of rupees 318.68 every passing day.

The idea should be clear to you by now. Like other options Greeks, theta is also additive. Theta of the position would be positive when net positions are short. If the net position is long, theta of the position would be negative.

Let’s discuss the total theta of a complex strategy.

Below is the Iron Condor strategy.

Nifty is trading around 15830.

We bought 15500 PE at 59 and 16150 CE at 21.20.

We sold 15650 PE at 56.50 and 16000 CE at 55.40.

Total premium paid is 80.20. Total premium received is 111.90. Net premium received is 31.70.

![](./images/image-239.png)

Below are total Greeks of the position.

![](./images/image-240.png)

In this strategy, theta is positive since there are more short positions in options. Gamma is negative. Delta is negative but near zero.

**Time and** **Volatility**

The days to expiration have a direct relationship to theta. Theta value increases faster as expiry gets closer and when options are traded during the last week of expiry. Hence, when you trade options during such a period, the premium drops rapidly. In such a period, short positions have more chances of winning even though premiums are less. As they have a high theta amount, they will erode faster.

Below chart shows the behaviour of Theta.

![](./images/image-241.png)

This could be the duration of the contract or an intraday session. Theta typically behaves like the graph shown above.

A = Beginning of the session or expiry. Theta decay is slow.

B = Beginning of the middle period of the expiry or the session. Theta decay is comparatively more.

C = Middle period and beginning of the last period of the expiry of a session. Theta decay is faster.

D = The last week, the last session of expiry or the last hour of the session. There will be rapid theta decay.

The speed will be more if volatility is low and the market trend is range bound.

This explains why we often see steep premium decay in the last hours or on the last day of an expiration.

During the early life of an option, the rate of time-value decay is similar for all options. But as expiration approaches, the rate of decay slows down for ITM & OTM options while it accelerates for ATM options. This happens because there is high extrinsic value left in the ATM options while there is low or negligible extrinsic value is left in ITM and OTM options.

During the first few days of an expiration, OTM options have a high premium value. That’s mostly time value. They are very expensive. Most people buy these options in the hope that there is still enough time left for them to expire and that they will have multi-fold returns. However, it has a low success rate. Most of the time, the premium value will erode faster and you will lose money on that option. In fact, even if your anticipated move comes, you will lose in option premiums because of erosion of time value. Hence, if your anticipated move does not come quickly don’t hold high theta value options. It is better to buy ITM options during early period of expiry unless you anticipate a quick move and buying it for very short-term.

Remember, theta of near month (front month) options is higher than that of next month (back-month) options.

Like other Options Greeks, Theta will also get impacted because of an increase in volatility, interest rates or passing time. Volatility has a direct effect on theta. If volatility is high, theta will be higher. When volatility is high, there is uncertainty in the market & options have high premiums. As a result, options have a higher extrinsic value & therefore will have higher thetas compared to the same options under low volatility conditions.

Option sellers bet on positive theta but there is no free lunch. Positive Theta also comes with negative Gamma. Sound confusing? Let me explain.

When you have short options, you are positive in theta. We discussed in the last chapter that Gamma is negative if you have shorted the options. Hence, if you are short on options, you are positive in Theta but negative in Gamma.

[Previous](../gamma-%ce%b3/index.md)

[Next](../vega/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_uulq6t.jpg)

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