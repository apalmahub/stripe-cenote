
import React from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Trash2 } from 'lucide-react';

interface CartSummaryProps {
  total: number;
  isProcessing: boolean;
  onClearCart: () => Promise<void>;
  onCheckout: () => Promise<void>;
}

const CartSummary = ({ total, isProcessing, onClearCart, onCheckout }: CartSummaryProps) => {
  const formatPrice = (amount: number, currency: string) => {
    const price = amount / 100;
    if (currency === 'usd') {
      return `$${price.toFixed(2)} USD`;
    } else if (currency === 'mxn') {
      return `$${price.toFixed(2)} MXN`;
    }
    return `${price.toFixed(2)} ${currency.toUpperCase()}`;
  };

  return (
    <div className="space-y-4 pt-4 border-t">
      <div className="flex justify-between items-center">
        <span className="text-lg font-bold">Total:</span>
        <span className="text-lg font-bold text-cyan-600">
          {formatPrice(total, 'mxn')}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        <Button
          variant="outline"
          onClick={onClearCart}
          className="flex items-center space-x-2"
        >
          <Trash2 className="h-4 w-4" />
          <span>Limpiar</span>
        </Button>
        <Button
          onClick={onCheckout}
          disabled={isProcessing}
          className="bg-cyan-600 hover:bg-cyan-700 flex items-center space-x-2"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>{isProcessing ? 'Procesando...' : 'Pagar'}</span>
        </Button>
      </div>
    </div>
  );
};

export default CartSummary;
