import axios from 'axios';

interface ExchangeRates {
  [key: string]: number;
}

interface ExchangeRateResponse {
  base: string;
  rates: ExchangeRates;
}

export async function getExchangeRates(baseCurrency: string): Promise<ExchangeRates> {
  try {
    const response = await axios.get<ExchangeRateResponse>(
      `https://api.exchangerate-api.com/v4/latest/${baseCurrency}`
    );
    return response.data.rates;
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    throw new Error('Failed to fetch exchange rates');
  }
}

export async function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string
): Promise<number> {
  if (fromCurrency === toCurrency) {
    return amount;
  }

  const rates = await getExchangeRates(fromCurrency);
  const rate = rates[toCurrency];
  
  if (!rate) {
    throw new Error(`Exchange rate not found for ${toCurrency}`);
  }

  return amount * rate;
}

export async function getCountryCurrency(countryCode: string): Promise<string> {
  try {
    const response = await axios.get(
      `https://restcountries.com/v3.1/alpha/${countryCode}`
    );
    
    const country = response.data[0];
    const currencies = country.currencies;
    const currencyCode = Object.keys(currencies)[0];
    
    return currencyCode;
  } catch (error) {
    console.error('Error fetching country currency:', error);
    return 'USD'; // Default fallback
  }
}
