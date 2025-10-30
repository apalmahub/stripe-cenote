
import React from 'react';
import { ShoppingCart } from 'lucide-react';

const EmptyCart = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center">
      <ShoppingCart className="h-12 w-12 text-gray-400 mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">Tu carrito está vacío</h3>
      <p className="text-gray-500">Agrega productos para comenzar tu aventura</p>
    </div>
  );
};

export default EmptyCart;
