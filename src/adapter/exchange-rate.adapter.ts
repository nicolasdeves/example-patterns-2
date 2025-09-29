import { ExchangeRateService } from "../services/exchange-rate.service";

export async function getDolarValueAdapter() {
    //Adapter pode ser muito importante em integrações, visto que transforma os dados de uma API externa, por exemplo,
    // em um formato ideal para o uso dentro do sistema.

    const exchangeRateService = new ExchangeRateService();
    const result = await exchangeRateService.getUSD();

    const dolarPrice = result.USDBRL.ask;

    return dolarPrice;
}
