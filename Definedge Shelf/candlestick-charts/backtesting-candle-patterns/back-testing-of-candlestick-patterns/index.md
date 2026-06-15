[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Candlestick Charts

- [Index(0)](../../../category/candlestick-charts/index-candlestick-charts/index.md)
- [Introduction(1)](../../../category/candlestick-charts/introduction-candlestick-charts/index.md)
- [More on Candles(1)](../../../category/candlestick-charts/more-on-candles/index.md)
- [Single Candle Patterns(5)](../../../category/candlestick-charts/single-candle-patterns/index.md)
- [Double Candle Patterns(16)](../../../category/candlestick-charts/double-candle-patterns/index.md)
- [Multi Candle Patterns(24)](../../../category/candlestick-charts/multi-candle-patterns/index.md)
- [Narrow & Wide Range Candles(2)](../../../category/candlestick-charts/narrow-wide-range-candles/index.md)
- [Backtesting(4)](../../../category/candlestick-charts/backtesting-candle-patterns/index.md)
- [Bibliography(1)](../../../category/candlestick-charts/bibliography/index.md)
- [Q&A with Author(0)](../../../knowledge-section/index.md)

## Back-testing of candlestick patterns

by **PRASHANT SHAH** -

We have discussed various candlestick patterns. Many such patterns exist, and new patterns are continually being developed.

People use it in different ways. There are many traders who perform subjective analysis, who observe patterns and make decisions based on their observations. Some traders use it in conjunction with other tools and indicators. Some traders create objective trading systems based on them and so on.

With any approach, knowledge of data will help you make decisions about relying on patterns and trading signals. These patterns can also be used to develop trading strategies.

Keeping this in mind, I have backtested a number of candlestick patterns.

This write-up is divided into three parts:

- Criteria and the universe
- Occurrence data
- Performance data

The performance data is further divided into four segments

- Bullish patterns on single, double and multi-candle formations
- Top bullish patterns
- Bearish patterns on single, double and multi-candle formations
- Top bearish patterns
- Data of bullish pattern based on stop-loss and target

Back-testing patterns is a challenging process. A pattern's performance will be influenced by the exit criteria that are used if we consider it as an entry signal for trading or investing.

**Criteria**

I thought of using some other pattern as exit criteria, but that may not be very useful because a trader can’t practically track all the price patterns. Another approach would be to use some kind of indicator to indicate when to exit the trade. However, this would be more of a trading system with a price and an indicator. Also, I considered setting a percentage price target for exit, but that will depend on the instrument. Different price targets may be set for index, large cap, and mid cap securities. A mid cap stock can easily move by 5% but it is not that common for the index.

As a result, I chose to test the patterns based on the risk-reward ratio. We discussed the level of invalidation of each pattern. That is, when the pattern will be negated. Let’s treat that invalidation level as a stop-loss level after entry. The 1:1 risk-reward ratio would mean that the target is equal to the stop-loss. In the case of a 1:2 risk-reward ratio, the target would be twice the amount of the stop-loss.

**Un** **iverse**

I decided to use as many stocks as possible and to use a significant period in order to get a larger sample size. Large sample size makes numbers more reliable.

The Nifty 500 stock index is the largest available group on the NSE. It represents large cap, mid cap and some small cap stocks as well. The Nifty 500 stock group was selected as of February 2023, and the patterns have been backtested since the instrument's inception until December 31, 2022. Therefore, almost 27 years of daily time frame data will be considered for backtesting so that there is a sufficient number of occurrences (sample size) to draw reliable conclusions.

I backtested about 100 candlestick patterns but I have removed some of them from the data.

**Occurrence** s

The occurrence of patterns is also a very interesting study. We can learn from the data which patterns are commonly occurring and which ones are less frequent.

Below are the bullish single candlestick patterns in terms of occurrences.

![](./images/image-1024x591.png)

Below is a table showing the number of occurrences of each pattern during the period of backtesting.

|     |     |
| --- | --- |
| **Bullish Patterns** | **Occurrences** |
| NR4 | 203957 |
| Narrow body 4 | 198852 |
| W4 | 198517 |
| Doji | 159482 |
| NR7 | 124936 |
| Narrow body 7 | 118900 |
| W7 | 116976 |
| Long-legged doji | 51727 |
| Inverted hammer / Shooting Star | 49574 |
| Hammer / Hanging Man | 48058 |
| Rickshaw man doji | 27412 |
| Grave stone doji | 22883 |
| Belt-hold line Bullish | 22696 |
| Butterfly doji | 20001 |

A lack of volume or a number of stocks that went through sideways periods may contribute to the occurrence of narrow range candles.

Below are the bullish double candlestick patterns in terms of occurrences.

![](./images/image-1-1024x580.png)

Below is a table showing the number of occurrences of each pattern during the period of backtesting.

|     |     |
| --- | --- |
| **Bullish Patterns** | **Occurrences** |
| Bullish Star | 122682 |
| Doji Star Bullish | 81643 |
| Harami Bullish | 77368 |
| Bull sash | 66173 |
| Engulfing Bullish | 47793 |
| Window gap Bullish | 30056 |
| Rain drop | 18172 |
| Harami cross Bullish | 11728 |
| Counter attack lines Bullish | 9899 |
| Piercing pattern | 8262 |
| Kicker Bullish | 4466 |
| Separating Bullish | 2389 |

Below are the bullish Multi-candlestick patterns in terms of occurrences.

![](./images/image-2-1024x542.png)

Below is a table showing the number of occurrences of each pattern during the period of backtesting.

|     |     |
| --- | --- |
| **Bullish Patterns** | **Occurrences** |
| Sandwich Bullish | 42242 |
| Three river bottom | 42178 |
| Piercing pattern - variation | 24259 |
| 3 unclosed window - Bullish | 19197 |
| Three Inside Up | 19081 |
| Three Outside Up | 18659 |
| Morning Star | 17592 |
| Ladder bottom | 15636 |
| Three Advancing Soliders | 8902 |
| Three line strike - Bullish | 8408 |
| The Rising Three Pattern | 5256 |
| Breakaway Pattern Bullish | 4466 |
| Mathold pattern | 2716 |
| Stick Sandwich Bullish | 2135 |
| Upside Gap Tasuki | 961 |
| Tri star bullish | 549 |
| Up gap side by side green lines | 264 |
| Abandon baby bottom | 112 |

I have tested bullish patterns for bullish conditions and bearish patterns for bearish conditions. Neutral candlestick patterns are tested on both sides.

Below is a data for Single candle bearish pattern occurrences.

|     |     |
| --- | --- |
| **Bearish Patterns** | **Occurrences** |
| W4 | 197988 |
| Narrow body 4 | 183097 |
| NR4 | 179318 |
| Doji | 157295 |
| W7 | 123207 |
| Narrow body 7 | 108427 |
| NR7 | 105670 |
| Long-legged doji | 51327 |
| Hammer - bearish | 50828 |
| Inverted hammer / Shooting Star | 46668 |
| Belt-hold line Bearish | 30249 |
| Rickshaw Man Doji | 27410 |
| Grave Stone Doji | 22364 |
| Butterfly Doji | 20286 |

Below is a data for Double candle bearish pattern occurrences.

|     |     |
| --- | --- |
| **Bearish Patterns** | **Occurrences** |
| Bearish star | 103027 |
| Engulfing Bearish | 76464 |
| Doji Star Bearish | 66288 |
| Dark Cloud Cover - Variation | 41573 |
| Hammer / Hanging Man | 39828 |
| Bear sash | 34890 |
| Window gap bearish | 24314 |
| Counter attach lines Bearish | 13421 |
| Dark Cloud Cover | 11881 |
| Harami Cross Bearish | 6224 |
| Upside gap two crows | 5589 |
| Kicker Bearish | 2762 |
| Separating lines Bearish | 1554 |

Below is a data for Multi-candle bearish pattern occurrences.

|     |     |
| --- | --- |
| **Bearish Patterns** | **Occurrences** |
| Three Outside Down | 35546 |
| Three Black Crows | 31563 |
| Sandwich Bearish | 23402 |
| Three Evening Star | 15754 |
| 3 Unclosed Window  Bearish | 14599 |
| Three Inside Down | 9747 |
| Ladder Top | 8132 |
| The Falling three Pattern | 4629 |
| Breakaway Pattern Bearish | 2762 |
| Three Line Strike - Bearish | 1756 |
| Stick Sandwich bearish | 1558 |
| Downside Gap Tasuki | 1492 |
| Tri star bearish | 482 |
| Down gap side by side green lines | 143 |
| Abandon baby top | 118 |

We discussed Doji and types of Doji patterns. Below is their bifurcation in terms of occurrences.

![](./images/image-9.png)

**Performance**

The exit criteria selected to test the performance of the pattern were 1:2 risk-reward. Meaning, if the initial stop-loss is 1 point, the profit exit is 2 points.

The data shows the number of occurrences, average return, success rate and expectancy.

**Occurrence:** Number of times the pattern has occurred. It can vary as per the exit criteria defined.

**Average return:** Gain or loss generated per occurrence.

**Risk–reward ratio:** Average profit of all successful trades divided by the average loss of all failed trades. It shows the reward generated against the risk of 1 point or 1-rupee.

**Success ratio:** Ratio of occurrences that resulted in a positive outcome. It is also known as the gain-loss ratio or hit ratio.

**Expectancy:** While performing tests on pattern occurrence, success rate alone is not sufficient to evaluate. A pattern can have a lower winning rate but be more rewarding over a period due to a higher risk–reward rate. Hence, outcomes must be evaluated based on expectancy; its formula is as follows:

Expectancy: (Success Ratio x Risk–Reward Ratio) - Failure Ratio

Expectancy basically indicates whether a strategy is profitable or not.

In simple words, if the success rate of any strategy is 80% but risk–reward is 0.20, then it is not a profitable strategy, simply because 0.20 paise is made 8 times and 1 rupee is lost twice, which will generate negative expectancy. Thus, success rate alone, or risk-reward for that matter, cannot suffice to evaluate performance. Positive expectancy helps in identifying workable strategies.

I have sorted the strategy based on expectancy. Positive expectancy is good, higher the expectancy better it is.

Average return is also an important criteria.

Below is a performance table of bullish single candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bullish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Inverted hammer / Shooting Star | 49389 | 0.5 | 71.65 | 0.53 |
| Grave stone doji | 22870 | 0.05 | 95.57 | 0.35 |
| Narrow body 7 | 75906 | 2.06 | 43.69 | 0.31 |
| W7 | 78440 | 1.94 | 45.4 | 0.29 |
| NR7 | 81205 | 1.88 | 44.38 | 0.29 |
| Long-legged doji | 50931 | 0.4 | 54.82 | 0.26 |
| Narrow body 4 | 123856 | 1.32 | 43.78 | 0.25 |
| Doji | 153865 | 0.36 | 56.26 | 0.25 |
| NR4 | 127215 | 1.28 | 44.54 | 0.24 |
| W4 | 134285 | 1.15 | 45.83 | 0.23 |
| Belt-hold line Bullish | 21084 | 0.54 | 39.55 | 0.15 |
| Rickshaw man doji | 27349 | 0.15 | 73.08 | 0.15 |
| Hammer / Hanging Man | 45367 | 0.32 | 37.09 | 0.10 |
| Butterfly doji | 19746 | 0.11 | 80.39 | 0.06 |

Inverted hammer or shooting star patterns have a decent success rate and expectancy. Narrow body 7 (narrow body in last 7 candles), W4 (Wide range candle in last 7 candles), NR7 (Narrow range candle in last 7 candles) have decent average return per occurrence.

Below is a performance table of bullish double candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bullish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Separating Bullish | 2376 | 1.41 | 44.7 | 0.33 |
| Kicker Bullish | 4380 | 2.02 | 43.17 | 0.32 |
| Window gap Bullish | 25621 | 1.98 | 41.19 | 0.26 |
| Bull sash | 57622 | 1.08 | 41.16 | 0.24 |
| Doji Star Bullish | 78833 | 0.43 | 49.5 | 0.24 |
| Harami Bullish | 72351 | 0.68 | 41.89 | 0.23 |
| Harami cross Bullish | 11626 | 0.45 | 44.14 | 0.22 |
| Rain drop | 18110 | 0.35 | 58.14 | 0.22 |
| Bullish Star | 92354 | 1.12 | 40.17 | 0.21 |
| Engulfing Bullish | 43396 | 0.93 | 40.35 | 0.20 |
| Counter attack lines Bullish | 9832 | 0.29 | 43.55 | 0.14 |
| Piercing pattern | 8154 | 0.54 | 38.01 | 0.12 |

Separating lines and Bullish kicker patterns have a better expectancy. Kicker, bullish window gap, separating lines and bull sash patterns have a decent average return per occurrence.

Below is a performance table of bullish multi-candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bullish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| 3 unclosed window - Bullish | 15840 | 3.76 | 42.87 | 0.37 |
| The Rising Three Pattern | 5059 | 2.79 | 43.47 | 0.35 |
| Mathold pattern | 2679 | 2.31 | 43.34 | 0.34 |
| Breakaway Pattern Bullish | 4380 | 2.02 | 43.17 | 0.32 |
| Three line strike - Bullish | 8202 | 1.54 | 43.48 | 0.31 |
| Three Outside Up | 17101 | 1.97 | 42.09 | 0.29 |
| Three river bottom | 39008 | 1.22 | 43.04 | 0.29 |
| Three Inside Up | 17885 | 1.6 | 41.9 | 0.28 |
| Three Advancing Soliders | 8398 | 1.66 | 41.43 | 0.26 |
| Morning Star | 16896 | 1.18 | 41.34 | 0.23 |
| Ladder bottom | 15207 | 1.06 | 41.42 | 0.21 |
| Sandwich Bullish | 38075 | 0.89 | 39.57 | 0.19 |
| Piercing pattern - variation | 23506 | 0.53 | 38.66 | 0.14 |
| Upside Gap Tasuki | 960 | 0.39 | 37.71 | 0.09 |
| Abandon baby bottom | 112 | 0.41 | 36.61 | 0.07 |
| Stick Sandwich Bullish | 2127 | 0.14 | 38.79 | 0.05 |
| Up gap side by side green lines | 261 | -0.13 | 33.72 | -0.02 |
| Tri star bullish | 522 | -0.18 | 33.33 | -0.03 |

3 session unclosed window, the rising three and mat-hold pattern, breakaway pattern and three outside up are bullish. They also have decent average return per occurrence.

If we combine them, below are the top 15 bullish patterns based on expectancy.

|     |     |     |     |     |     |
| --- | --- | --- | --- | --- | --- |
| **Sr No** | **Bullish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| 1 | Inverted hammer / Shooting Star | 49389 | 0.5 | 71.65 | 0.53 |
| 2 | 3 unclosed window - Bullish | 15840 | 3.76 | 42.87 | 0.37 |
| 3 | The Rising Three Pattern | 5059 | 2.79 | 43.47 | 0.35 |
| 4 | Grave stone doji | 22870 | 0.05 | 95.57 | 0.35 |
| 5 | Mathold pattern | 2679 | 2.31 | 43.34 | 0.34 |
| 6 | Separating Bullish | 2376 | 1.41 | 44.7 | 0.33 |
| 7 | Breakaway Pattern Bullish | 4380 | 2.02 | 43.17 | 0.32 |
| 8 | Kicker Bullish | 4380 | 2.02 | 43.17 | 0.32 |
| 9 | Narrow body 7 | 75906 | 2.06 | 43.69 | 0.31 |
| 10 | Three line strike - Bullish | 8202 | 1.54 | 43.48 | 0.31 |
| 11 | Three Outside Up | 17101 | 1.97 | 42.09 | 0.29 |
| 12 | W7 | 78440 | 1.94 | 45.4 | 0.29 |
| 13 | NR7 | 81205 | 1.88 | 44.38 | 0.29 |
| 14 | Three river bottom | 39008 | 1.22 | 43.04 | 0.29 |
| 15 | Three Inside Up | 17885 | 1.60 | 41.9 | 0.28 |

![](./images/image-58-1024x379.png)First three patterns from the list of bullish patterns based on expectancy

Below are the top 15 patterns in terms of average return per occurrence

|     |     |     |     |     |     |
| --- | --- | --- | --- | --- | --- |
| **Sr No** | **Bullish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| 1 | 3 unclosed window - Bullish | 15840 | 3.76 | 42.87 | 0.37 |
| 2 | The Rising Three Pattern | 5059 | 2.79 | 43.47 | 0.35 |
| 3 | Mathold pattern | 2679 | 2.31 | 43.34 | 0.34 |
| 4 | Narrow body 7 | 75906 | 2.06 | 43.69 | 0.31 |
| 5 | Breakaway Pattern Bullish | 4380 | 2.02 | 43.17 | 0.32 |
| 6 | Kicker Bullish | 4380 | 2.02 | 43.17 | 0.32 |
| 7 | Window gap Bullish | 25621 | 1.98 | 41.19 | 0.26 |
| 8 | Three Outside Up | 17101 | 1.97 | 42.09 | 0.29 |
| 9 | W7 | 78440 | 1.94 | 45.4 | 0.29 |
| 10 | NR7 | 81205 | 1.88 | 44.38 | 0.29 |
| 11 | Three Advancing Soliders | 8398 | 1.66 | 41.43 | 0.26 |
| 12 | Three Inside Up | 17885 | 1.60 | 41.9 | 0.28 |
| 13 | Three line strike - Bullish | 8202 | 1.54 | 43.48 | 0.31 |
| 14 | Separating Bullish | 2376 | 1.41 | 44.7 | 0.33 |
| 15 | Narrow body 4 | 123856 | 1.32 | 43.78 | 0.25 |

![](./images/image-59-1024x354.png)First three patterns from the list of bullish patterns based on average return

Above data is for bullish patterns.

Bearish patterns have a different story.

Below is a performance table of bearish single candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bearish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Hammer & Hanging Man | 50624 | 0.33 | 57.31 | 0.30 |
| Butterfly Doji | 20281 | 0.04 | 95.51 | 0.24 |
| Rickshaw Man Doji | 27348 | 0.01 | 68.52 | 0.01 |
| Doji | 150385 | -0.02 | 44.31 | -0.01 |
| Grave Stone Doji | 21982 | -0.02 | 73.16 | -0.01 |
| Long-legged doji | 50321 | -0.02 | 41.63 | -0.01 |
| Belt-hold line Bearish | 27631 | -0.14 | 34.48 | -0.04 |
| Inverted hammer / Shooting Star | 44238 | -0.43 | 29.35 | -0.15 |
| W4 | 132626 | -0.77 | 34.5 | -0.15 |
| Narrow body 4 | 110130 | -1.08 | 31.71 | -0.19 |
| NR4 | 107198 | -1.14 | 31.88 | -0.19 |
| W7 | 82640 | -1.24 | 33.07 | -0.20 |
| Narrow body 7 | 67522 | -1.81 | 29.63 | -0.25 |
| NR7 | 64872 | -1.97 | 29.53 | -0.26 |

Below is a performance table of bearish double candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bearish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Doji Star Bearish | 64267 | -0.06 | 40.19 | -0.03 |
| Harami Cross Bearish | 6147 | -0.12 | 34.93 | -0.05 |
| Hammer / Hanging Man | 38020 | -0.27 | 32.14 | -0.08 |
| Separating lines Bearish | 1539 | 0.38 | 33.07 | -0.08 |
| Bear sash | 32414 | -0.42 | 31.18 | -0.09 |
| Counter attack lines Bearish | 13281 | -0.23 | 32.87 | -0.10 |
| Kicker Bearish | 2682 | -0.81 | 32.81 | -0.11 |
| Dark Cloud Cover - Variation | 39196 | -0.47 | 30.53 | -0.12 |
| Engulfing Bearish | 66147 | -0.55 | 30.47 | -0.12 |
| Window gap bearish | 19390 | -1.06 | 32.21 | -0.12 |
| Dark Cloud Cover | 11633 | -0.58 | 29.65 | -0.13 |
| Bearish star | 77700 | -0.89 | 29.76 | -0.16 |
| Upside gap two crows | 5535 | -0.72 | 28.87 | -0.16 |

Below is a performance table of bearish multi-candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bearish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Down gap side by side green lines | 143 | 1.01 | 44.76 | 0.20 |
| Stick Sandwich bearish | 1557 | -0.12 | 34.17 | -0.05 |
| Abandon baby top | 117 | -0.37 | 33.33 | -0.06 |
| Sandwich Bearish | 21964 | -0.47 | 31.27 | -0.10 |
| Three Line Strike - Bearish | 1738 | -0.53 | 31.93 | -0.10 |
| Breakaway Pattern Bearish | 2682 | -0.81 | 32.81 | -0.11 |
| Ladder Top | 8017 | -0.64 | 29.99 | -0.13 |
| Three Evening Star | 15099 | -0.76 | 29.95 | -0.14 |
| Downside Gap Tasuki | 1483 | -0.69 | 34.39 | -0.15 |
| Three Inside Down | 9420 | -0.98 | 29.09 | -0.16 |
| Tri star bearish | 455 | -1.41 | 39.34 | -0.18 |
| Three Outside Down | 30925 | -1.48 | 27.39 | -0.22 |
| Three Black Crows | 26804 | -1.68 | 26.94 | -0.23 |
| The Falling three Pattern | 4484 | -1.98 | 27.54 | -0.23 |
| 3 Unclosed Window  Bearish | 11078 | -2.97 | 29.04 | -0.24 |

For bearish trade occurrences, you must have noticed that the expectancy is mostly negative. That is because in the 27 years of data being considered for the study, India has seen mostly a bull market. Prices have moved up and the undertone has been bullish.

Therefore, the performance of bearish patterns is not as good as the performance of bullish patterns. The performance numbers will change if we test them during a bearish period such as 2008.

If the market structure changes and we come across a bearish market trend, the performance of bearish patterns will differ.

Below are the 5 patterns shown positive expectancy or positive average returns for bearish trades.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bearish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Down gap side by side green lines | 143 | 1.01 | 44.76 | 0.20 |
| Separating lines Bearish | 1539 | 0.38 | 33.07 | -0.08 |
| Hammer & Hanging Man | 50624 | 0.33 | 57.31 | 0.30 |
| Butterfly Doji | 20281 | 0.04 | 95.51 | 0.24 |
| Rickshaw Man Doji | 27348 | 0.01 | 68.52 | 0.01 |

![](./images/image-60-1024x316.png)Bearish Patterns

**Stop-loss & Target method for bullish patterns**

To test the patterns in the Nifty 500 stock universe, I used many exit conditions. As one method, we followed a stop-loss of 2% and a target of 10% for bullish patterns. This method is expected to have a lower hit ratio, but I tested it in order to gain an understanding of how the patterns perform.

The following is a list of the top patterns using that method.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bullish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Separating lines Bullish | 2384 | 0.98 | 24.92 | 0.49 |
| Kicker Bullish | 4509 | 0.94 | 24.57 | 0.47 |
| The gravestone doji | 16947 | 0.85 | 23.9 | 0.42 |
| Mat hold Pattern | 2730 | 0.79 | 23.3 | 0.4 |
| Three line strike Bullish | 8463 | 0.77 | 23.11 | 0.39 |
| Harami Cross Bullish | 11329 | 0.75 | 22.97 | 0.38 |
| Three River Bottom | 42177 | 0.75 | 22.93 | 0.37 |
| Harami Bullish | 71268 | 0.73 | 22.76 | 0.36 |
| Inverted Hammer & Shooting Star | 42753 | 0.7 | 22.49 | 0.35 |
| Three Morning Star | 17825 | 0.7 | 22.49 | 0.35 |

It should be noted that I have not considered breakout or any other condition following the occurrence of the pattern. I have simply looked at the qualification of the pattern. Upon qualification, the pattern is considered an entry pattern. I have not used any trend filters for the candlestick patterns.

Charges or taxes are not considered since the goal is to get an idea of the performance of the patterns. Trading strategies can be built using that knowledge.

In general, the average return and other data can be considered time-independent. The data should be regarded as indicative in nature. The data is applicable to lower and higher timeframes as well.

Performance data of patterns is only for illustration purposes. The result will change if the exit condition is changed. It is also possible to use some other indicator or strategy instead of the risk-reward ratio. You can also use them in your subjective analysis. **The purpose of this study is to obtain an approximate understanding of performance and the occurrence of these patterns.**

You need confirmation or filtering for trading candlestick patterns.

My favourite approach would be to combine it with noiseless charts.

The data is analyzed over a wide range of stocks. When tested on different instruments, the results may differ. We can, however, draw reasonable conclusions about the performance data due to the large universe and sample size.

You can backtest this for your selected instrument and more filters in Rzone and TradePoint.

The Definedge RZone platform was very helpful in making this mammoth task of testing so many patterns a breeze. The team has worked extensively to make these platforms accessible to retail traders as well.

Let's have a look at the patterns on Nifty chart as well.

[Next](../hammer-pattern-data/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_o9hizr.jpg)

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