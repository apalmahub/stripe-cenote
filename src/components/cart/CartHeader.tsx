
import React from 'react';
import { SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { ShoppingCart } from 'lucide-react';

const CartHeader = () => {
  return (
    <SheetHeader>
      <SheetTitle className="flex items-center space-x-2">
        <ShoppingCart className="h-5 w-5" />
        <span>Carrito de Compras</span>
      </SheetTitle>
    </SheetHeader>
  );
};

export default CartHeader;
