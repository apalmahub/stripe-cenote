import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { getStripe, createCheckoutSession } from '@/services/stripeService';

interface StripePaymentFormProps {
  amount: number;
  currency: string;
  productName: string;
  onPaymentSuccess: () => void;
  onPaymentCancel: () => void;
}

const StripePaymentForm = ({ 
  amount, 
  currency, 
  productName,
  onPaymentSuccess,
  onPaymentCancel
}: StripePaymentFormProps) => {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      // Preparar los items para Stripe
      const items = [
        {
          price_data: {
            currency: currency,
            product_data: {
              name: productName,
            },
            unit_amount: amount,
          },
          quantity: 1,
        }
      ];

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
      setIsProcessing(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pago con Stripe</CardTitle>
        <CardDescription>
          Procederás a pagar {productName} por un total de ${(amount / 100).toFixed(2)} {currency.toUpperCase()}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center p-4 bg-gray-100 rounded-md">
          <span className="text-gray-500">Formulario de pago seguro con Stripe</span>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col space-y-2">
        <Button 
          className="w-full bg-blue-600 hover:bg-blue-700"
          onClick={handlePayment}
          disabled={isProcessing}
        >
          {isProcessing ? 'Procesando...' : `Pagar ${(amount / 100).toFixed(2)} ${currency.toUpperCase()}`}
        </Button>
        <Button 
          variant="outline" 
          className="w-full"
          onClick={onPaymentCancel}
          disabled={isProcessing}
        >
          Cancelar
        </Button>
      </CardFooter>
    </Card>
  );
};

export default StripePaymentForm;