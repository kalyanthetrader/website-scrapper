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

## Nifty Candlestick Pattern Back-testing

by **PRASHANT SHAH** -

I backtested the patterns on the Nifty daily candlestick chart to analyse the performance.

Criteria of testing is the same but it is tested on daily candlestick chart of Nifty 50 index.

This write-up is divided into two parts:

- Occurrence data
- Performance data

The performance data is further divided into four segments

- Bullish patterns on single, double and multi-candle formations
- Top bullish patterns
- Bearish patterns on single, double and multi-candle formations
- Top bearish patterns
- Testing based on stop-loss and target % and top bullish - bearish patterns based on that

**Occurrence** s

Below are the bullish single candlestick patterns in terms of occurrences on Nifty.

![](./images/image-20-1024x567.png)

Below is a table showing the number of occurrences of each pattern during the period of backtesting.

|     |     |
| --- | --- |
| **Bullish Patterns** | **Occurrences** |
| Doji | 877 |
| W4 | 551 |
| Belt Hold line Bullish | 396 |
| NR4 | 385 |
| Narrow Body 4 | 375 |
| W7 | 366 |
| Long legged Doji | 267 |
| Hammer & Hanging Man | 250 |
| NR7 | 245 |
| Narrow Body 7 | 235 |
| Rickshaw Man Doji | 224 |
| Inverted Hammer & Shooting Star | 187 |
| Butterfly Doji | 179 |
| The Gravestone Doji | 140 |

Below are the bullish double candlestick patterns in terms of occurrences on Nifty.

![](./images/image-22-1024x526.png)

Below is a table showing the number of occurrences of each pattern during the period of backtesting.

|     |     |
| --- | --- |
| **Bullish Patterns** | **Occurrences** |
| Doji Star Bullish | 425 |
| Star Bullish | 359 |
| Harami Bullish | 300 |
| Bull Sash | 289 |
| Engulfing Pattern Bullish | 160 |
| Window / Gap Bullish | 136 |
| Piercing Pattern-Variation | 94 |
| Rain drop | 81 |
| Counter Attack Line Bullish | 54 |
| Harami Cross Bullish | 53 |
| Kicker Bullish | 31 |
| Separating lines Bullish | 25 |
| Piercing Pattern | 14 |
| Upward Gap Tasuki | 12 |

The bullish star, doji star, and harami cross patterns often appearing on the Nifty chart indicate the formation of wide body candles followed by narrow body candles.

Below are the bullish Multi-candlestick patterns in terms of occurrences on Nifty.

![](./images/image-25-1024x523.png)

Below is a table showing the number of occurrences of each pattern during the period of backtesting.

|     |     |
| --- | --- |
| **Bullish Patterns** | **Occurrences** |
| Sandwich Bullish | 162 |
| Three Inside up | 99 |
| 3 Unclosed Bullish Window | 87 |
| Three River Bottom | 82 |
| Three Outside up | 81 |
| Ladder Bottom | 67 |
| Three Morning Star | 64 |
| Three Advancing Soldiers | 31 |
| Breakaway Bullish | 31 |
| Three line strike Bullish | 24 |
| Mat Hold Pattern Bullish | 11 |
| Rising Three Bullish | 6 |
| Stick Sandwich Bullish | 5 |
| Up Gap Side by side Green lines | 3 |
| Abandoned Baby Bottom | 1 |
| Tri Star Bullish | 0 |

I have tested bullish patterns for bullish conditions and bearish patterns for bearish conditions. Neutral candlestick patterns are tested on both sides.

Below is a data for bearish pattern occurrences.

We discussed Doji and types of Doji patterns. Below is their bifurcation in terms of occurrences on the Nifty chart.

![](./images/image-54.png)

**Performance**

The exit criteria selected to test the performance of the pattern were 1:2 risk-reward. Meaning, if the initial stop-loss is 1 point, the profit exit is 2 points.

I have sorted the strategy based on expectancy. Positive expectancy is good, higher the expectancy better it is.

Below is a performance table of bullish single candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bullish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| The Gravestone Doji | 140 | 0.15 | 65.71 | 0.82 |
| Inverted Hammer & Shooting Star | 187 | 0.17 | 57.22 | 0.57 |
| Rickshaw Man Doji | 224 | 0.16 | 50.45 | 0.38 |
| Long legged Doji | 267 | 0.20 | 46.07 | 0.37 |
| W7 | 366 | 0.86 | 45.90 | 0.34 |
| Butterfly Doji | 179 | 0.17 | 44.13 | 0.34 |
| Belt Hold line Bullish | 396 | 0.54 | 45.71 | 0.33 |
| Narrow Body 7 | 235 | 1.25 | 41.28 | 0.33 |
| NR4 | 385 | 0.74 | 43.38 | 0.25 |
| Hammer & Hanging Man | 250 | 0.31 | 38.40 | 0.25 |
| W4 | 551 | 0.52 | 47.01 | 0.24 |
| Narrow Body 4 | 375 | 0.73 | 42.93 | 0.24 |
| NR7 | 245 | 0.88 | 39.18 | 0.23 |
| Doji | 877 | 0.12 | 45.95 | 0.19 |

Doji and Hammer patterns have a better expectancy. There is a greater average return for NR4, NR7, and Narrow Body candles indicating better performance of bullish breakout patterns following narrow range candle formation.

Below is a performance table of bullish double candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bullish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Separating lines Bullish | 25 | 0.96 | 44.00 | 0.80 |
| Counter Attack Line Bullish | 54 | 0.68 | 57.41 | 0.66 |
| Star Bullish | 359 | 0.79 | 43.18 | 0.33 |
| Window / Gap Bullish | 136 | 0.89 | 41.18 | 0.33 |
| Kicker Bullish | 31 | 0.61 | 38.71 | 0.31 |
| Engulfing Pattern Bullish | 160 | 0.56 | 40.00 | 0.27 |
| Bull Sash | 289 | 0.61 | 44.29 | 0.26 |
| Rain drop | 81 | 0.15 | 45.68 | 0.23 |
| Doji Star Bullish | 425 | 0.15 | 44.71 | 0.18 |
| Piercing Pattern | 14 | 0.56 | 64.29 | 0.13 |
| Harami Cross Bullish | 53 | 0.13 | 43.40 | 0.12 |
| Harami Bullish | 300 | 0.16 | 43.33 | 0.10 |
| Piercing Pattern-Variation | 94 | 0.06 | 43.62 | 0.02 |
| Upward Gap Tasuki | 12 | -0.59 | 16.67 | -0.36 |

Separating and counter attack lines have a better expectancy. Piercing patterns have a better success rate. Bullish star and bullish window breakout have superior average returns.

Below is a performance table of bullish multi-candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bullish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Rising Three Bullish | 6 | 4.51 | 50.00 | 1.33 |
| Three Outside up | 81 | 1.98 | 51.85 | 0.58 |
| 3 Unclosed Bullish Window | 87 | 1.31 | 41.38 | 0.39 |
| Three Advancing Soldiers | 31 | 1.33 | 45.16 | 0.36 |
| Three line strike Bullish | 24 | 0.65 | 45.83 | 0.32 |
| Breakaway Bullish | 31 | 0.61 | 38.71 | 0.31 |
| Ladder Bottom | 67 | 1.03 | 52.24 | 0.28 |
| Three River Bottom | 82 | 0.36 | 41.46 | 0.19 |
| Three Inside up | 99 | 0.42 | 42.42 | 0.14 |
| Sandwich Bullish | 162 | 0.14 | 38.27 | 0.07 |
| Abandoned Baby Bottom | 1 | 2.69 | 100.00 | 0.00 |
| Three Morning Star | 64 | -0.01 | 37.50 | -0.01 |
| Mat Hold Pattern Bullish | 11 | -0.64 | 27.27 | -0.28 |
| Stick Sandwich Bullish | 5 | -2.89 | 20.00 | -0.73 |
| Up Gap Side by side Green lines | 3 | -1.98 | 0.00 | -1.00 |
| Tri Star Bullish | 0 | 0.00 | 0.00 | -1.00 |

Although the Rising Three is rare in terms of its occurrence, it is a strong bullish indicator. Returns are higher for three outside up, unclosed window for three sessions, and advancing solider patterns.

If we combine them, below are the top 15 bullish patterns based on average return per occurrence.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bullish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Rising Three Bullish | 6 | 4.51 | 50.00 | 1.33 |
| Abandoned Baby Bottom | 1 | 2.69 | 100.00 | 0.00 |
| Three Outside up | 81 | 1.98 | 51.85 | 0.58 |
| Three Advancing Soldiers | 31 | 1.33 | 45.16 | 0.36 |
| 3 Unclosed Bullish Window | 87 | 1.31 | 41.38 | 0.39 |
| Narrow Body 7 | 235 | 1.25 | 41.28 | 0.33 |
| Ladder Bottom | 67 | 1.03 | 52.24 | 0.28 |
| Separating lines Bullish | 25 | 0.96 | 44.00 | 0.80 |
| Window / Gap Bullish | 136 | 0.89 | 41.18 | 0.33 |
| NR7 | 245 | 0.88 | 39.18 | 0.23 |
| W7 | 366 | 0.86 | 45.90 | 0.34 |
| Star Bullish | 359 | 0.79 | 43.18 | 0.33 |
| NR4 | 385 | 0.74 | 43.38 | 0.25 |
| Narrow Body 4 | 375 | 0.73 | 42.93 | 0.24 |
| Counter Attack Line Bullish | 54 | 0.68 | 57.41 | 0.66 |

![](./images/image-61-1024x369.png)First three patterns from the list of bullish patterns

The abandoned baby bottom pattern is not shown because it is a rare pattern and there was just one incident of it.

Above data is for bullish patterns.

Below is a performance table of bearish single candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bearish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Butterfly Doji | 188 | 0.10 | 56.38 | 0.67 |
| Hammer & Hanging Man | 285 | 0.12 | 50.53 | 0.34 |
| Long legged Doji | 272 | 0.11 | 43.38 | 0.21 |
| Rickshaw Man Doji | 222 | 0.09 | 44.14 | 0.20 |
| Doji | 910 | 0.10 | 42.42 | 0.17 |
| Inverted Hammer & Shooting Star | 181 | 0.06 | 34.81 | 0.06 |
| The Gravestone Doji | 139 | -0.02 | 35.97 | -0.04 |
| Narrow Body 4 | 713 | -0.14 | 33.94 | -0.08 |
| W4 | 619 | -0.16 | 36.03 | -0.08 |
| Belt Hold line Bearish | 264 | -0.14 | 33.71 | -0.09 |
| NR4 | 725 | -0.16 | 36.83 | -0.09 |
| Narrow Body 7 | 425 | -0.20 | 32.47 | -0.09 |
| W7 | 353 | -0.39 | 34.28 | -0.14 |
| NR7 | 439 | -0.35 | 32.80 | -0.16 |

Doji and Hammer patterns have a better expectancy for bearish patterns on Nifty.

Below is a performance table of bearish double candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bearish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Dark cloud cover - variation | 148 | 0.16 | 42.57 | 0.21 |
| Kicker Bearish | 12 | 0.42 | 25.00 | 0.18 |
| Counter Attack Line Bearish | 117 | 0.08 | 35.04 | 0.11 |
| Doji Star Bearish | 529 | 0.06 | 39.13 | 0.10 |
| Bear Sash | 200 | 0.09 | 38.00 | 0.04 |
| Star Bearish | 289 | 0.03 | 36.33 | 0.01 |
| Engulfing Pattern Bearish | 278 | -0.20 | 30.58 | -0.10 |
| Harami Cross Bearish | 24 | -0.08 | 25.00 | -0.15 |
| Harami Bearish | 158 | -0.24 | 31.01 | -0.18 |
| Window / Gap Bearish | 110 | -0.93 | 29.09 | -0.30 |
| Separating lines Bearish | 16 | -0.69 | 25.00 | -0.32 |
| Dark cloud cover | 40 | -0.59 | 20.00 | -0.44 |

Below is a performance table of bearish multi-candlestick patterns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bearish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Upside Gap Two Crows | 21 | 0.85 | 42.86 | 1.01 |
| Breakaway Bearish | 12 | 0.42 | 25.00 | 0.18 |
| Abandoned Baby Top | 2 | 4.06 | 100.00 | 0.00 |
| Three Black Crows | 102 | -0.09 | 32.35 | -0.03 |
| Stick Sandwich Bearish | 12 | -0.04 | 33.33 | -0.05 |
| Ladder Top | 86 | -0.16 | 32.56 | -0.09 |
| Three Outside down | 122 | -0.66 | 27.05 | -0.21 |
| Three Evening Star | 65 | -0.69 | 30.77 | -0.27 |
| 3 Unclosed Bearish Window | 63 | -1.07 | 25.40 | -0.28 |
| Sandwich Bearish | 132 | -0.68 | 25.00 | -0.31 |
| Three Inside down | 43 | -1.06 | 23.26 | -0.35 |
| Three line strike Bearish | 3 | -1.42 | 33.33 | -0.41 |
| Falling Three Bearish | 10 | -2.70 | 20.00 | -0.44 |
| Down Gap Side by side Green lines | 0 | 0.00 | 0.00 | -1.00 |
| Tri Star Bearish | 0 | 0.00 | 0.00 | -1.00 |
| Downward Gap Tasuki | 9 | -1.69 | 0.00 | -1.00 |

The data reveals that the number of bearish trades with positive expectancy and average returns is greater for Nifty charts than for stock charts.

The table below presents a list of patterns on the Nifty chart with a positive expectancy and average returns.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bearish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Abandoned Baby Top | 2 | 4.06 | 100.00 | 0.00 |
| Upside Gap Two Crows | 21 | 0.85 | 42.86 | 1.01 |
| Breakaway Bearish | 12 | 0.42 | 25.00 | 0.18 |
| Kicker Bearish | 12 | 0.42 | 25.00 | 0.18 |
| Dark cloud cover - variation | 148 | 0.16 | 42.57 | 0.21 |
| Hammer & Hanging Man | 285 | 0.12 | 50.53 | 0.34 |
| Long legged Doji | 272 | 0.11 | 43.38 | 0.21 |
| Butterfly Doji | 188 | 0.10 | 56.38 | 0.67 |
| Doji | 910 | 0.10 | 42.42 | 0.17 |
| Rickshaw Man Doji | 222 | 0.09 | 44.14 | 0.20 |
| Bear Sash | 200 | 0.09 | 38.00 | 0.04 |
| Counter Attack Line Bearish | 117 | 0.08 | 35.04 | 0.11 |
| Doji Star Bearish | 529 | 0.06 | 39.13 | 0.10 |
| Inverted Hammer & Shooting Star | 181 | 0.06 | 34.81 | 0.06 |
| Star Bearish | 289 | 0.03 | 36.33 | 0.01 |

![](./images/image-62-1024x353.png)First three patterns from the list of bearish patterns

The abandoned baby top pattern is not shown because it is a rare pattern and there were just two incidents of it.

**Testing with stop-loss & Target %**

Considering that it is a single instrument, Nifty, it also provides the opportunity to test based on stop-loss and target levels. The table below shows patterns tested with a stop-loss of 0.50% and a target of 1%.

Keeping it 1:2 because we are testing it on daily candlestick charts, and many traders don't even wait for 1:2. It has been tested in many other combinations, and the results are more or less the same.

Below are the top 10 bullish patterns based on a 0.50% stop-loss and 1% target.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bullish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Rising Three Bullish | 6 | 0.5 | 66.67 | 1 |
| Abandoned Baby Bottom | 1 | 1 | 100 | 1 |
| Piercing Pattern | 15 | 0.4 | 60 | 0.8 |
| Ladder Bottom | 72 | 0.27 | 51.39 | 0.54 |
| Counter Attack Line Bullish | 53 | 0.26 | 50.94 | 0.53 |
| Three River Bottom | 100 | 0.25 | 50 | 0.5 |
| Three Advancing Soldiers | 35 | 0.23 | 48.57 | 0.46 |
| Bull Sash | 426 | 0.19 | 45.77 | 0.37 |
| Belt Hold line Bullish | 532 | 0.18 | 45.3 | 0.36 |
| Three Inside up | 113 | 0.16 | 44.25 | 0.33 |

A rising three and an abandoned baby bottom are rare patterns. Bull sash and belt hold lines that occur frequently have produced better results. The ladder bottom and three river bottom chart patterns show better performance when a bounce back follows a correcting candle.

Below are the 5 bearish patterns that show positive data based on a 0.50% stop-loss and 1% target.

|     |     |     |     |     |
| --- | --- | --- | --- | --- |
| **Bearish Patterns** | **Occurrences** | **AR** | **SR** | **Expectancy** |
| Three line strike Bearish | 3 | 0.5 | 66.67 | 1 |
| Abandoned Baby Top | 2 | 0.25 | 50 | 0.5 |
| Bear Sash | 246 | 0.09 | 39.02 | 0.17 |
| Belt Hold line Bearish | 331 | 0.05 | 36.56 | 0.1 |
| Three Evening Star | 75 | 0.04 | 36 | 0.08 |

Performance data of patterns is only for illustration purposes. The result will change if the exit condition is changed. It is also possible to use some other indicator or strategy instead of the risk-reward ratio. You can also use them in your subjective analysis. **The purpose of this study is to obtain an approximate understanding of performance and the occurrence of these patterns.**

The Definedge RZone platform was very helpful in making this mammoth task of testing so many patterns a breeze. The team has worked extensively to make these platforms accessible to retail traders as well.

Let's have a look at top bullish and bearish patterns based on the above study.

[Previous](../hammer-pattern-data/index.md)

[Next](../../top-patterns/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_c97i0a.jpg)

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