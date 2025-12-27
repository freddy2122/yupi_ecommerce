"use client";

import { createContext, useCallback, useEffect, useMemo, useState } from "react";

interface ContextProps {
  selectedCurrency: Function;
  selectedCurr: { currency: string; symbol: string; value: number };
  currencies: { currency: string; symbol: string; value: number }[];
}
export const Context = createContext({} as ContextProps);

export const Provider = (props: any) => {
  const DEFAULT_CURRENCY = useMemo(() => ({ currency: "XOF", symbol: "FCFA", value: 1 }), []);

  const CURRENCY_META = useMemo(
    () => [
      { currency: "XOF", symbol: "FCFA" },
      { currency: "XAF", symbol: "FCFA" },
      { currency: "NGN", symbol: "₦" },
      { currency: "GHS", symbol: "GH₵" },
      { currency: "MAD", symbol: "د.م." },
      { currency: "DZD", symbol: "د.ج" },
      { currency: "TND", symbol: "د.ت" },
      { currency: "EGP", symbol: "£" },
      { currency: "ZAR", symbol: "R" },
      { currency: "KES", symbol: "KSh" },
      { currency: "UGX", symbol: "USh" },
      { currency: "TZS", symbol: "TSh" },
      { currency: "RWF", symbol: "FRw" },
      { currency: "ETB", symbol: "Br" },
      { currency: "USD", symbol: "$" },
      { currency: "EUR", symbol: "€" },
    ],
    []
  );

  const [rates, setRates] = useState<Record<string, number> | null>(null);

  const [selectedCurr, setSelectedCurr] = useState(DEFAULT_CURRENCY);

  const currencies = useMemo(() => {
    return CURRENCY_META.map((meta) => ({
      currency: meta.currency,
      symbol: meta.symbol,
      value: rates?.[meta.currency] ?? 1,
    }));
  }, [CURRENCY_META, rates]);

  const selectedCurrency = useCallback((cur: { currency?: string; symbol?: string; value?: number }) => {
    const currencyCode = String(cur?.currency || DEFAULT_CURRENCY.currency).toUpperCase();
    const meta = CURRENCY_META.find((m) => m.currency === currencyCode);
    const symbol = String(cur?.symbol || meta?.symbol || DEFAULT_CURRENCY.symbol);
    const computedValue = rates?.[currencyCode];
    const value = typeof computedValue === "number" ? computedValue : typeof cur?.value === "number" ? cur.value : 1;
    const next = { currency: currencyCode, symbol, value };

    setSelectedCurr(next);
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem("selected_currency", JSON.stringify(next));
      }
    } catch {
      
    }
  }, [CURRENCY_META, DEFAULT_CURRENCY.currency, DEFAULT_CURRENCY.symbol, rates]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const cached = localStorage.getItem("currency_rates_xof");
      if (cached) {
        const parsed = JSON.parse(cached);
        const ts = typeof parsed?.ts === "number" ? parsed.ts : 0;
        const savedRates = parsed?.rates && typeof parsed.rates === "object" ? parsed.rates : null;
        if (savedRates && Date.now() - ts < 24 * 60 * 60 * 1000) {
          setRates(savedRates);
          return;
        }
      }
    } catch {
      
    }

    const load = async () => {
      try {
        const res = await fetch("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/xof.json", {
          cache: "no-store",
        });
        if (!res.ok) return;
        const json: any = await res.json();
        const baseRates = json?.xof && typeof json.xof === "object" ? json.xof : null;
        if (!baseRates) return;
        const normalized: Record<string, number> = { XOF: 1, XAF: 1 };
        for (const [k, v] of Object.entries(baseRates)) {
          if (typeof v === "number") normalized[String(k).toUpperCase()] = v;
        }
        setRates(normalized);
        try {
          localStorage.setItem("currency_rates_xof", JSON.stringify({ ts: Date.now(), rates: normalized }));
        } catch {
          
        }
      } catch {
        
      }
    };

    void load();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!rates) return;

    setSelectedCurr((prev) => {
      const computedValue = rates?.[prev.currency];
      if (typeof computedValue !== "number" || computedValue === prev.value) return prev;
      const next = { ...prev, value: computedValue };
      try {
        localStorage.setItem("selected_currency", JSON.stringify(next));
      } catch {
        
      }
      return next;
    });
  }, [rates]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const cached = localStorage.getItem("selected_currency");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed.currency === "string" && typeof parsed.symbol === "string" && typeof parsed.value === "number") {
          setSelectedCurr(parsed);
          return;
        }
      }
    } catch {
      
    }

    const XOF_COUNTRIES = new Set([
      "BJ", "BF", "CI", "GW", "ML", "NE", "SN", "TG",
    ]);
    const XAF_COUNTRIES = new Set([
      "CM", "CF", "TD", "CG", "GA", "GQ",
    ]);

    const COUNTRY_TO_CURRENCY: Record<string, string> = {
      NG: "NGN",
      GH: "GHS",
      MA: "MAD",
      DZ: "DZD",
      TN: "TND",
      EG: "EGP",
      ZA: "ZAR",
      KE: "KES",
      UG: "UGX",
      TZ: "TZS",
      RW: "RWF",
      ET: "ETB",
      US: "USD",
      FR: "EUR",
      DE: "EUR",
      ES: "EUR",
      IT: "EUR",
    };

    const detect = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/", { cache: "no-store" });
        if (!res.ok) throw new Error("geo-ip failed");
        const data: any = await res.json();
        const countryCode = String(data?.country_code || data?.country || "").toUpperCase();

        let currencyCode = DEFAULT_CURRENCY.currency;
        if (XAF_COUNTRIES.has(countryCode)) currencyCode = "XAF";
        else if (XOF_COUNTRIES.has(countryCode)) currencyCode = "XOF";
        else if (COUNTRY_TO_CURRENCY[countryCode]) currencyCode = COUNTRY_TO_CURRENCY[countryCode];

        selectedCurrency({ currency: currencyCode });
      } catch {
        selectedCurrency(DEFAULT_CURRENCY);
      }
    };

    void detect();
  }, [DEFAULT_CURRENCY, selectedCurrency]);

  const currencyContext = {
    selectedCurr,
    selectedCurrency,
    currencies,
  };

  return <Context.Provider value={currencyContext}> {props.children}</Context.Provider>;
};

export const { Consumer } = Context;

export { Context as CurrencyContext, Provider as CurrencyContextProvider };
