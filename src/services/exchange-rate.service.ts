export class ExchangeRateService {
  async getUSD() {
    const res = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL");
    const data = await res.json();
    return data;
  }
}
