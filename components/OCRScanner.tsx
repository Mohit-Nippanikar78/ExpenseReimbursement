'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Button from './Button';

interface OCRScannerProps {
  onResult: (data: any) => void;
}

export default function OCRScanner({ onResult }: OCRScannerProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    // Create preview
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Process with OCR
    setIsProcessing(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/ocr/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      onResult(data);
    } catch (error) {
      console.error('OCR processing error:', error);
      alert('Failed to process receipt');
    } finally {
      setIsProcessing(false);
    }
  }, [onResult]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif']
    },
    maxFiles: 1,
  });

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
      <div {...getRootProps()} className="cursor-pointer text-center">
        <input {...getInputProps()} />
        {preview ? (
          <div className="space-y-4">
            <img src={preview} alt="Receipt preview" className="max-h-64 mx-auto rounded" />
            {isProcessing && (
              <p className="text-brand font-medium">Processing receipt...</p>
            )}
          </div>
        ) : (
          <div className="py-8">
            <div className="text-6xl mb-4">📄</div>
            {isDragActive ? (
              <p className="text-brand font-medium">Drop the receipt here...</p>
            ) : (
              <div>
                <p className="text-gray-600 mb-2">
                  Drag & drop a receipt image here, or click to select
                </p>
                <p className="text-sm text-gray-400">
                  Supports: PNG, JPG, JPEG, GIF
                </p>
              </div>
            )}
          </div>
        )}
      </div>
      {preview && !isProcessing && (
        <div className="mt-4 text-center">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setPreview(null);
            }}
          >
            Clear
          </Button>
        </div>
      )}
    </div>
  );
}
