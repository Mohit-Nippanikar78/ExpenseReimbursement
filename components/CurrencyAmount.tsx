interface CurrencyAmountProps {
  amount: number;
  currency: string;
  className?: string;
}

export default function CurrencyAmount({ amount, currency, className = '' }: CurrencyAmountProps) {
  const formatAmount = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  return (
    <span className={className}>
      {formatAmount(amount, currency)}
    </span>
  );
}
