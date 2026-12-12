import fxClientSource from './fxClient.txt';
import {brand} from './settings.mjs';
export const brandIcon=brand.icon?'<link rel="icon" href="'+brand.icon+'">':'';
export function brandLogo(lang){
 return '<a class="logo" href="/'+lang+'/">'+(brand.logo?'<img src="'+brand.logo+'" alt="'+brand.name+'" height="36">':brand.name)+'</a>';
}
const fxCurrencies = 'USD AUD BRL CAD CHF CNY CZK DKK EUR GBP HKD HUF IDR ILS INR ISK JPY KRW MXN MYR NOK NZD PHP PLN RON SEK SGD THB TRY TWD ZAR'.split(' ');
const fxSeed = {"date": "Sat, 12 Dec 2026 00:02:32 +0000", "rates": {"USD": 1, "AED": 3.6725, "AFN": 67.040306, "ALL": 82.818333, "AMD": 359.865142, "ANG": 1.79, "AOA": 932.365844, "ARS": 1629.1393, "AUD": 1.532953, "AWG": 1.79, "AZN": 1.704483, "BAM": 1.811414, "BBD": 2, "BDT": 124.630295, "BGN": 1.811414, "BHD": 0.376, "BIF": 3022.066157, "BMD": 1, "BND": 1.29654, "BOB": 12.15247, "BRL": 5.757306, "BSD": 1, "BTN": 92.573666, "BWP": 14.811929, "BYN": 3.033291, "BZD": 2, "CAD": 1.436902, "CDF": 2300.297115, "CHF": 0.862175, "CLF": 0.026207, "CLP": 1035.896157, "CNH": 6.683026, "CNY": 6.692041, "COP": 3505.652065, "CRC": 445.138987, "CUP": 24, "CVE": 102.123167, "CZK": 22.67737, "DJF": 177.721, "DKK": 6.912415, "DOP": 61.986189, "DZD": 139.125806, "EGP": 54.239745, "ERN": 15, "ETB": 161.891247, "EUR": 0.926505, "FJD": 2.318667, "FKP": 0.773906, "FOK": 6.912394, "GBP": 0.77391, "GEL": 2.593376, "GGP": 0.773906, "GHS": 12.037982, "GIP": 0.773906, "GMD": 74.990448, "GNF": 8902.187505, "GTQ": 7.689564, "GYD": 210.516287, "HKD": 7.830743, "HNL": 27.015433, "HRK": 6.978162, "HTG": 131.642801, "HUF": 340.576816, "IDR": 18411.50294, "ILS": 3.323166, "IMP": 0.773906, "INR": 92.573938, "IQD": 1524.633731, "IRR": 1950865.560396, "ISK": 126.121529, "JEP": 0.773906, "JMD": 159.100423, "JOD": 0.709, "JPY": 161.324358, "KES": 130.157159, "KGS": 87.629093, "KHR": 4096.800851, "KID": 1.532949, "KMF": 455.641454, "KRW": 1325.486882, "KWD": 0.313635, "KYD": 0.833333, "KZT": 470.390067, "LAK": 22589.890329, "LBP": 89500, "LKR": 332.835154, "LRD": 164.074417, "LSL": 17.461502, "LYD": 6.526491, "MAD": 10.180727, "MDL": 18.59605, "MGA": 4621.003181, "MKD": 57.183494, "MMK": 2110.834319, "MNT": 3592.163636, "MOP": 8.065665, "MRU": 41.123742, "MUR": 46.925992, "MVR": 15.501743, "MWK": 1747.94539, "MXN": 19.883082, "MYR": 4.170015, "MZN": 63.97182, "NAD": 17.461502, "NGN": 1384.4373, "NIO": 36.967052, "NOK": 9.955891, "NPR": 148.117866, "NZD": 1.857164, "OMR": 0.384497, "PAB": 1, "PEN": 3.468223, "PGK": 4.534424, "PHP": 64.09977, "PKR": 277.060622, "PLN": 4.136775, "PYG": 6311.119794, "QAR": 3.64, "RON": 4.938686, "RSD": 108.902795, "RUB": 82.578154, "RWF": 1484.35354, "SAR": 3.75, "SBD": 8.112756, "SCR": 14.452079, "SDG": 550.878105, "SEK": 10.447527, "SGD": 1.296541, "SHP": 0.773906, "SLE": 23.65877, "SLL": 23658.769958, "SOS": 574.781268, "SRD": 37.631217, "SSP": 6196.184334, "STN": 22.69095, "SYP": 122.471842, "SZL": 17.461502, "THB": 33.963042, "TJS": 9.302574, "TMT": 3.508284, "TND": 3.098285, "TOP": 2.446167, "TRY": 51.203802, "TTD": 6.768151, "TVD": 1.532949, "TWD": 33.07321, "TZS": 2696.197936, "UAH": 45.28943, "UGX": 4139.964899, "UYU": 41.388534, "UZS": 12199.745705, "VES": 939.5581, "VND": 26085.884254, "VUV": 122.323957, "WST": 2.838978, "XAF": 607.521939, "XCD": 2.7, "XCG": 1.79, "XDR": 0.748338, "XOF": 607.521939, "XPF": 110.520671, "YER": 237.576533, "ZAR": 17.46159, "ZMW": 21.560823, "ZWG": 26.4531, "ZWL": 26.4531}};
let fxLast = fxSeed;
let fxRefreshAt = 0;
let fxPending;
function fxValid(rates) {
  return rates?.USD === 1 && fxCurrencies.every(code => Number.isFinite(rates[code]) && rates[code] > 0);
}
async function fetchFxRates() {
  const now = Date.now();
  if (now < fxRefreshAt) return fxLast;
  if (fxPending) return fxPending;
  fxPending = (async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    try {
      const url = 'https://open.er-api.com/v6/latest/USD';
      const response = await fetch(url, {signal: controller.signal, cf: {cacheEverything: true, cacheTtlByStatus: {'200-299': 3600, '400-599': 0}}});
      if (!response.ok) throw new Error('Rate service unavailable');
      const data = await response.json();
      const date = Date.parse(data.time_last_update_utc);
      if (data.base_code !== 'USD' || !fxValid(data.rates) || !Number.isFinite(date) || date < Date.parse(fxLast.date)) throw new Error('Invalid rate response');
      fxLast = {date: new Date(date).toISOString(), rates: Object.fromEntries(fxCurrencies.map(code => [code, data.rates[code]]))};
      fxRefreshAt = now + 3600000;
    } catch {
      fxRefreshAt = now + 60000;
    } finally {
      clearTimeout(timeout);
      fxPending = undefined;
    }
    return fxLast;
  })();
  return fxPending;
}


export function currencyPicker(lang) {
  const labels = {en:'Currency',zh:'货币',de:'Währung',es:'Moneda',fr:'Devise',it:'Valuta',pl:'Waluta',pt:'Moeda',ro:'Monedă',sv:'Valuta',nl:'Valuta',da:'Valuta',fi:'Valuutta',el:'Νόμισμα',cs:'Měna',hu:'Pénznem',bg:'Валута',sk:'Mena',hr:'Valuta',sl:'Valuta',lt:'Valiuta',lv:'Valūta',et:'Valuuta',ja:'通貨',ko:'통화',vi:'Tiền tệ',th:'สกุลเงิน',id:'Mata uang'};
  return '<select data-currency-picker aria-label="' + (labels[lang] || labels.en) + '">' + fxCurrencies.map(code => '<option value="' + code + '">' + code + '</option>').join('') + '</select>';
}
export function fxPrice(usd, lang) {
  if (usd == null || String(usd).trim() === '' || !Number.isFinite(Number(usd))) return '';
  const value = Number(usd);
  return '<span data-usd="' + value + '">' + new Intl.NumberFormat(lang, {style:'currency', currency:'USD'}).format(value) + '</span>';
}
export function fxScripts() {
  return '<script id="finds-fx-seed" type="application/json">' + JSON.stringify(fxSeed) + '</script><script src="/currency.js" defer></script>';
}
export const fxCredit = '<a href="https://www.exchangerate-api.com/" target="_blank" rel="noopener" lang="en">ExchangeRate-API</a>';
export async function fxRoute(pathname) {
  if (pathname === '/exchange-rates.json') {
    const result = await fetchFxRates();
    return Response.json(result, {headers:{'Cache-Control':'public,max-age=60'}});
  }
  if (pathname === '/currency.js') return new Response('(' + fxClientSource + ')()', {headers:{'Content-Type':'application/javascript; charset=utf-8','Cache-Control':'public,max-age=300'}});
  return null;
}
