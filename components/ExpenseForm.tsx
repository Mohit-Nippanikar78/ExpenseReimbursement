'use client';

import React, { useState } from 'react';
import Input from './Input';
import Button from './Button';
import OCRScanner from './OCRScanner';

interface ExpenseFormProps {
  onSubmit: (data: ExpenseFormData) => void;
  isLoading?: boolean;
}

export interface ExpenseFormData {
  amount: number;
  currency: string;
  category: string;
  description: string;
  date: string;
  receiptUrl?: string;
}

export default function ExpenseForm({ onSubmit, isLoading = false }: ExpenseFormProps) {
  const [formData, setFormData] = useState<ExpenseFormData>({
    amount: 0,
    currency: 'USD',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [showOCR, setShowOCR] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleOCRResult = (data: any) => {
    if (data.amount) setFormData(prev => ({ ...prev, amount: data.amount }));
    if (data.currency) setFormData(prev => ({ ...prev, currency: data.currency }));
    if (data.date) setFormData(prev => ({ ...prev, date: data.date }));
    if (data.merchant) setFormData(prev => ({ ...prev, description: data.merchant }));
    setShowOCR(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex justify-end mb-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => setShowOCR(!showOCR)}
        >
          📷 Scan Receipt
        </Button>
      </div>

      {showOCR && (
        <div className="mb-4">
          <OCRScanner onResult={handleOCRResult} />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Amount"
          type="number"
          name="amount"
          step="0.01"
          value={formData.amount}
          onChange={handleChange}
          required
        />
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Currency
          </label>
          <select
            name="currency"
            value={formData.currency}
            onChange={handleChange}
            className="input-field w-full"
            required
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="INR">INR</option>
            <option value="JPY">JPY</option>
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="input-field w-full"
          required
        >
          <option value="">Select Category</option>
          <option value="Travel">Travel</option>
          <option value="Meals">Meals</option>
          <option value="Accommodation">Accommodation</option>
          <option value="Office Supplies">Office Supplies</option>
          <option value="Software">Software</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <Input
        label="Date"
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        required
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="input-field w-full"
          rows={3}
          required
        />
      </div>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? 'Submitting...' : 'Submit Expense'}
      </Button>
    </form>
  );
}
