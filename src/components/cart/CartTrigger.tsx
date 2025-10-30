
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SheetTrigger } from '@/components/ui/sheet';
import { ShoppingCart } from 'lucide-react';

interface CartTriggerProps {
  itemCount: number;
  onRefreshCart: () => void;
}

const CartTrigger = ({ itemCount, onRefreshCart }: CartTriggerProps) => {
  const handleClick = () => {
    onRefreshCart();
  };

  return (
    <SheetTrigger asChild>
      <Button 
        variant="outline" 
        size="sm" 
        className="relative"
        onClick={handleClick}
      >
        <ShoppingCart className="h-4 w-4" />
        {itemCount > 0 && (
          <Badge 
            variant="destructive" 
            className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
          >
            {itemCount}
          </Badge>
        )}
      </Button>
    </SheetTrigger>
  );
};

export default CartTrigger;
