# Market Phoenix Pulse

Create a very powerful trading tool that can pass all tools. Create a tool exactly like on the link copy everything features but change the name connect to live market.
- Phoenix Screener (phoenixscreener.com, Indian)

Check the link very copy everything, every features on the link create 3D Graphics ultra high quality HD features that shows the market movements it should show where the market is going like on the link open the link and improve the system performance and features.

"I allow you to configure everything here I can to configure one by one."

Data providers the user has API keys for (Forex api) and wants connected:
- Twelve Data (two keys, twelvedata.com/account/api-keys)
- Alpha Vantage (two keys)
- ExchangeRate-API (v6.exchangerate-api.com/v6/{KEY}/latest/USD)
- FCS API (fcsapi.com: public key, access key, and an FCSClient key)
- CurrencyFreaks
- currencylayer
- Fixer (fixer.io)
- freecurrencyapi (header `apikey`, api.freecurrencyapi.com/v1/latest)
- currencyapi (header `apikey`, api.currencyapi.com/v3/latest)
- EODHD
- Financial Modeling Prep: stable endpoints the user listed: historical-chart/{1min,5min,15min,30min,1hour,4hour}, historical-price-eod/{full,light,dividend-adjusted,non-split-adjusted}, company-screener, search-symbol, search-name, search-cik, search-cusip, search-isin, search-exchange-variants, quote, quote-short, aftermarket-trade, aftermarket-quote, batch-crypto-quotes, forex-list, batch-forex-quotes, all-exchange-market-hours, exchange-market-hours, holidays-by-exchange, index-list, batch-index-quotes (e.g. ^VIX), sp500-constituent, nasdaq-constituent, dowjones-constituent, acquisition-of-beneficial-ownership, insider-trading-transaction-type. Examples used AAPL, BTCUSD, EURUSD, ^VIX.
- Massive (massive.com, formerly Polygon): REST API key plus S3 flat files (files.massive.com, bucket "flatfiles", access key ID and secret). Options flat files: quotes, trades, minute aggregates, day aggregates (see attached Massive_API_Collection.md).
- Finnhub

The user pasted all key values in their chat. Do not put any key in code or return any value. Ask the user for each one through the secure secret flow, one by one, and call every provider from the backend only.

Attached: Robison_Complete.txt (an earlier screener prototype the user made: Twelve Data candles, EMA 20/55, RSI14, trend, watchlist, roadmap items) and Massive_API_Collection.md (the user's Massive API notes).

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://market-phoenix-pulse.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/111b1039-a0da-4db6-985d-703914dcd2df).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
