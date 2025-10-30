import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ShoppingCart, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const [paymentStatus, setPaymentStatus] = useState<'success' | 'pending' | 'failed' | 'loading'>('loading');

  useEffect(() => {
    const checkPaymentStatus = async () => {
      const sessionId = searchParams.get('session_id');
      
      if (sessionId) {
        // En una implementación real, aquí se verificaría el estado del pago con el backend
        // Por ahora, simularemos un pago exitoso
        setTimeout(() => {
          setPaymentStatus('success');
          toast({
            title: "¡Pago exitoso!",
            description: "Tu pago ha sido procesado correctamente.",
            variant: "default",
          });
        }, 1000);
      } else {
        // Si no hay session_id, puede ser una redirección directa
        setPaymentStatus('success');
      }
    };

    checkPaymentStatus();
  }, [searchParams, toast]);

  const handleContinueShopping = () => {
    navigate('/');
  };

  if (paymentStatus === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Verificando el estado de tu pago...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            {paymentStatus === 'success' ? (
              <CheckCircle className="h-8 w-8 text-green-600" />
            ) : (
              <AlertCircle className="h-8 w-8 text-red-600" />
            )}
          </div>
          <CardTitle className="text-2xl font-bold text-green-700">
            {paymentStatus === 'success' ? '¡Pago Exitoso!' : 'Pago Fallido'}
          </CardTitle>
          <CardDescription>
            {paymentStatus === 'success' 
              ? 'Tu pago ha sido procesado correctamente. Recibirás un email de confirmación pronto.' 
              : 'Hubo un problema al procesar tu pago. Por favor, inténtalo de nuevo.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center text-sm text-muted-foreground">
            Número de referencia: {searchParams.get('session_id') || 'N/A'}
          </div>
          
          <Button 
            onClick={handleContinueShopping}
            className="w-full bg-cyan-600 hover:bg-cyan-700"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Continuar comprando
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentSuccess;