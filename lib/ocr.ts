import Tesseract from 'tesseract.js';

export interface OCRResult {
  amount?: number;
  currency?: string;
  date?: string;
  merchant?: string;
  lines: string[];
  confidence: number;
}

export async function parseReceiptImage(imageBuffer: Buffer): Promise<OCRResult> {
  try {
    const { data } = await Tesseract.recognize(imageBuffer, 'eng', {
      logger: (m) => console.log(m),
    });

    const text = data.text;
    const lines = text.split('\n').filter(line => line.trim().length > 0);

    // Extract amount (look for common patterns)
    const amountMatch = text.match(/(?:total|amount|sum)[\s:]*\$?\s*(\d+[.,]\d{2})/i);
    const amount = amountMatch ? parseFloat(amountMatch[1].replace(',', '.')) : undefined;

    // Extract currency (look for currency symbols or codes)
    const currencyMatch = text.match(/\$|USD|EUR|GBP|INR|JPY/i);
    const currency = currencyMatch ? currencyMatch[0].toUpperCase().replace('$', 'USD') : undefined;

    // Extract date (look for date patterns)
    const dateMatch = text.match(/(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})/);
    const date = dateMatch ? dateMatch[1] : undefined;

    // Extract merchant (usually first line or near top)
    const merchant = lines[0]?.trim();

    return {
      amount,
      currency,
      date,
      merchant,
      lines,
      confidence: data.confidence,
    };
  } catch (error) {
    console.error('OCR parsing error:', error);
    throw new Error('Failed to parse receipt image');
  }
}
