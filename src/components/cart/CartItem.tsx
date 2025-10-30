
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Minus, X } from 'lucide-react';
import { CartItem as CartItemType } from '@/types/cart';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (itemId: string, newQuantity: number) => Promise<void>;
  onRemove: (itemId: string) => Promise<void>;
}

const CartItem = ({ item, onUpdateQuantity, onRemove }: CartItemProps) => {
  const formatPrice = (amount: number, currency: string) => {
    const price = amount / 100;
    if (currency === 'usd') {
      return `$${price.toFixed(2)} USD`;
    } else if (currency === 'mxn') {
      return `$${price.toFixed(2)} MXN`;
    }
    return `${price.toFixed(2)} ${currency.toUpperCase()}`;
  };

  const getProductTypeLabel = (type: string) => {
    switch (type) {
      case 'cenote': return 'Cenote';
      case 'tour': return 'Tour';
      case 'snorkel': return 'Snorkel';
      
      default: return type;
    }
  };

  return (
    <Card className="p-4">
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h4 className="font-medium text-gray-900">{item.product_name}</h4>
            <Badge variant="secondary" className="text-xs mt-1">
              {getProductTypeLabel(item.product_type)}
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRemove(item.id)}
            className="text-red-500 hover:text-red-700 h-6 w-6 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              className="h-6 w-6 p-0"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="h-6 w-6 p-0"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">
              {formatPrice(item.price_amount * item.quantity, item.currency)}
            </div>
            <div className="text-xs text-gray-500">
              {formatPrice(item.price_amount, item.currency)} c/u
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default CartItem;
