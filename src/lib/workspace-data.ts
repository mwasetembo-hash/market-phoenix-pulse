import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { getMarket, getProviderStatus } from "./market.functions";
import { demoMarket } from "./demo-market";
import { cleanSymbol, isInterval, isValidSymbol } from "./market";

export const workspaceSearch = z.object({
  symbol: z.string().default("NIFTY50").catch("NIFTY50"),
  interval: z.string().default("15min").catch("15min"),
  mode: z.string().default("demo").catch("demo"),
  q: z.string().default("").catch(""),
  filter: z.string().default("all").catch("all"),
  sort: z.string().default("score").catch("score"),
  chart: z.string().default("candles").catch("candles"),
});

export const providerQuery = queryOptions({ queryKey: ["providers"], queryFn: () => getProviderStatus(), staleTime: 30_000 });

export function marketQuery(symbol: string, interval: string, mode: string) {
  const s = isValidSymbol(symbol) ? cleanSymbol(symbol) : "NIFTY50";
  const i = isInterval(interval) ? interval : "15min";
  return queryOptions({
    queryKey: ["market", s, i, mode],
    queryFn: () => mode === "live" ? getMarket({ data: { symbol: s, interval: i } }) : Promise.resolve(demoMarket(s, i)),
    staleTime: 60_000,
    retry: false,
  });
}
