import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreditCard, Minus, Plus, ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useCart } from '@/hooks/useCart';
import { getStripe, createCheckoutSession } from '@/services/stripeService';

interface VipExperienceFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const VipExperienceForm = ({ isOpen, onClose }: VipExperienceFormProps) => {
  const [snorkelQuantity, setSnorkelQuantity] = useState(0);
  const { toast } = useToast();
  const { addToCart } = useCart();

  const baseTourPrice = 398000; // $3,980 MXN en centavos
  const snorkelPrice = 40000; // $400 MXN en centavos
  const totalSnorkelCost = snorkelQuantity * snorkelPrice;
  const totalAmount = baseTourPrice + totalSnorkelCost;

  const handleQuantityChange = (change: number) => {
    const newQuantity = snorkelQuantity + change;
    if (newQuantity >= 0 && newQuantity <= 99) {
      setSnorkelQuantity(newQuantity);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    if (value >= 0 && value <= 99) {
      setSnorkelQuantity(value);
    }
  };

  const handleAddToCart = async () => {
    try {
      console.log('Adding VIP experience to cart...');
      
      // Agregar el tour VIP base
      await addToCart('Experiencia VIP Cenotes', 'tour', baseTourPrice, 'mxn', 1);
      console.log('VIP tour added to cart');
      
      // Agregar snorkels si hay cantidad seleccionada
      if (snorkelQuantity > 0) {
        await addToCart('Snorkel', 'snorkel', snorkelPrice, 'mxn', snorkelQuantity);
        console.log(`${snorkelQuantity} snorkels added to cart`);
      }

      onClose();
    } catch (error) {
      console.error('Error al agregar al carrito:', error);
      toast({
        title: "Error",
        description: "No se pudieron agregar los productos al carrito",
        variant: "destructive",
      });
    }
  };

  const handlePayment = async () => {
    try {
      // Preparar los items para Stripe
      const items = [
        {
          price_data: {
            currency: 'mxn',
            product_data: {
              name: 'Experiencia VIP Cenotes',
            },
            unit_amount: baseTourPrice,
          },
          quantity: 1,
        }
      ];

      // Agregar snorkels si hay cantidad seleccionada
      if (snorkelQuantity > 0) {
        items.push({
          price_data: {
            currency: 'mxn',
            product_data: {
              name: 'Equipo de Snorkel',
            },
            unit_amount: snorkelPrice,
          },
          quantity: snorkelQuantity,
        });
      }

      // Crear la sesión de pago
      const session = await createCheckoutSession(
        items,
        `${window.location.origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
        `${window.location.origin}`
      );

      // Redirigir al checkout de Stripe
      const stripe = await getStripe();
      if (!stripe) {
        throw new Error('Error al cargar Stripe');
      }

      const { error } = await stripe.redirectToCheckout({
        sessionId: session.sessionId,
      });

      if (error) {
        throw new Error(error.message);
      }
    } catch (error: any) {
      console.error('Error al procesar el pago:', error);
      toast({
        title: "Error",
        description: error.message || "Error al procesar el pago. Por favor, inténtalo de nuevo.",
        variant: "destructive",
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-xl text-cyan-700">Experiencia VIP Cenotes</CardTitle>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900">Tour Base Incluye:</h4>
            <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
              <li>Grupo reducido</li>
              <li>Fotógrafo profesional</li>
              <li>Bebidas premium</li>
              <li>Ceremonia maya</li>
            </ul>
          </div>

          <div className="space-y-4">
            <Label htmlFor="snorkel-quantity" className="text-base font-semibold">
              Equipos de Snorkel Adicionales
            </Label>
            <div className="flex items-center justify-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuantityChange(-1)}
                disabled={snorkelQuantity <= 0}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <div className="text-center">
                <Input
                  id="snorkel-quantity"
                  type="number"
                  min="0"
                  max="99"
                  value={snorkelQuantity}
                  onChange={handleInputChange}
                  className="w-20 text-center"
                />
                <span className="text-xs text-gray-500">0-99 piezas</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuantityChange(1)}
                disabled={snorkelQuantity >= 99}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {snorkelQuantity > 0 && (
              <p className="text-sm text-gray-600 text-center">
                {snorkelQuantity} snorkel{snorkelQuantity > 1 ? 's' : ''} × $400 MXN = ${(totalSnorkelCost / 100).toFixed(2)} MXN
              </p>
            )}
          </div>

          <div className="border-t pt-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Tour VIP Base:</span>
                <span>$3,980.00 MXN</span>
              </div>
              {snorkelQuantity > 0 && (
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Snorkels ({snorkelQuantity}):</span>
                  <span>${(totalSnorkelCost / 100).toFixed(2)} MXN</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-lg border-t pt-2">
                <span>Total:</span>
                <span>${(totalAmount / 100).toFixed(2)} MXN</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline"
              className="flex items-center justify-center space-x-2"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Al Carrito</span>
            </Button>
            <Button 
              className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 flex items-center justify-center space-x-2"
              onClick={handlePayment}
            >
              <CreditCard className="h-4 w-4" />
              <span>Pagar Ahora</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VipExperienceForm;