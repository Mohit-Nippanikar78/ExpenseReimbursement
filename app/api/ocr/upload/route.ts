import { NextRequest, NextResponse } from 'next/server';
import { parseReceiptImage } from '@/lib/ocr';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Parse receipt
    const result = await parseReceiptImage(buffer);

    return NextResponse.json(result);
  } catch (error) {
    console.error('OCR upload error:', error);
    return NextResponse.json(
      { error: 'Failed to process receipt' },
      { status: 500 }
    );
  }
}
