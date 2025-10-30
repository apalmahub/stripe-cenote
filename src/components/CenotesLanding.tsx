
import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Waves, 
  MapPin, 
  Clock, 
  Users, 
  Camera, 
  Fish,
  LogOut,
  Star,
  CreditCard,
  
  Check,
  ShoppingCart
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import VipExperienceForm from './VipExperienceForm';
import SnorkelQuantityForm from './SnorkelQuantityForm';
import Cart from './Cart';
import { useCart } from '@/hooks/useCart';

const CenotesLanding = () => {
  const { user, logout, isLoading } = useAuth();
  const { toast } = useToast();
  const { addToCart } = useCart();
  const [isVipFormOpen, setIsVipFormOpen] = useState(false);
  const [isSnorkelFormOpen, setIsSnorkelFormOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const cenotes = [
    {
      name: "Cenote Dos Ojos",
      location: "Tulum",
      duration: "4 horas",
      price: "$1,780 MXN",
      amount: 178000, // en centavos
      rating: 4.9,
      image: "🏊‍♂️",
      description: "Dos cavernas conectadas con aguas cristalinas perfectas para snorkel"
    },
    {
      name: "Gran Cenote",
      location: "Tulum", 
      duration: "3 horas",
      price: "$1,300 MXN",
      amount: 130000, // en centavos
      rating: 4.8,
      image: "🤿",
      description: "Cenote abierto famoso por sus tortugas y formaciones rocosas"
    },
    {
      name: "Cenote Azul",
      location: "Playa del Carmen",
      duration: "5 horas",
      price: "$1,900 MXN", 
      amount: 190000, // en centavos
      rating: 4.7,
      image: "💙",
      description: "Aguas azul turquesa en un entorno selvático único"
    },
    {
      name: "Snorkel",
      location: "Equipo",
      duration: "Por pieza",
      price: "$400 MXN",
      amount: 40000, // en centavos
      rating: 4.5,
      image: "🤿",
      description: "Equipo de snorkel profesional para tu aventura acuática"
    }
  ];

  const tours = [
    {
      title: "Tour de 3 Cenotes",
      duration: "8 horas",
      includes: ["Transporte", "Guía certificado", "Equipo de snorkel", "Almuerzo"],
      price: "$2,980 MXN",
      amount: 298000, // en centavos
      paymentEnabled: true
    },
    {
      title: "Experiencia VIP Cenotes",
      duration: "6 horas", 
      includes: ["Grupo reducido", "Fotógrafo profesional", "Bebidas premium", "Ceremonia maya"],
      price: "$3,980 MXN",
      amount: 398000, // en centavos
      paymentEnabled: true
    }
  ];





  const handleAddToCart = async (
    productName: string, 
    productType: 'cenote' | 'tour' | 'snorkel',
    amount: number,
    currency: string = 'mxn'
  ) => {
    await addToCart(productName, productType, amount, currency);
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      toast({
        title: "Sesión cerrada",
        description: "Has cerrado sesión exitosamente",
      });
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      toast({
        title: "Error",
        description: "No se pudo cerrar la sesión. Inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleSnorkelSubmit = async (quantity: number) => {
    try {
      // Agregar snorkels al carrito
      await addToCart('Snorkel', 'snorkel', 40000, 'mxn', quantity);
      
      toast({
        title: "Snorkels agregados",
        description: `${quantity} snorkel${quantity > 1 ? 's' : ''} agregado${quantity > 1 ? 's' : ''} al carrito`,
      });
    } catch (error) {
      console.error('Error al agregar snorkels al carrito:', error);
      toast({
        title: "Error",
        description: "No se pudieron agregar los snorkels al carrito. Inténtalo de nuevo.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Waves className="h-8 w-8 text-cyan-600" />
              <h1 className="text-2xl font-bold text-gray-900">Cenotes Riviera Maya</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Cart />
              <span className="text-sm text-gray-600">¡Hola, {user?.email}!</span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex items-center space-x-1"
              >
                <LogOut className="h-4 w-4" />
                <span>{isLoggingOut ? 'Cerrando...' : 'Salir'}</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Descubre la Magia de los 
            <span className="text-cyan-600"> Cenotes</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Sumérgete en aguas cristalinas milenarias y explora las maravillas subterráneas 
            de la Riviera Maya con nuestros tours especializados
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center space-x-2 text-gray-700">
              <Fish className="h-5 w-5 text-cyan-600" />
              <span>Snorkel y Buceo</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-700">
              <Camera className="h-5 w-5 text-cyan-600" />
              <span>Fotografía Profesional</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-700">
              <Users className="h-5 w-5 text-cyan-600" />
              <span>Grupos Pequeños</span>
            </div>
          </div>
        </div>
      </section>


      {/* Cenotes con Reserva Inmediata */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Reserva Tu Aventura Ahora
          </h3>
          <p className="text-center text-gray-600 mb-12">
            Pago directo o agregar al carrito
          </p>
          <div className="grid md:grid-cols-4 gap-8">
            {cenotes.map((cenote, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="text-center pb-2">
                  <div className="text-4xl mb-2">{cenote.image}</div>
                  <CardTitle className="text-xl">{cenote.name}</CardTitle>
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{cenote.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{cenote.duration}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{cenote.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{cenote.rating}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-cyan-600">{cenote.price}</div>
                      <div className="text-sm text-gray-500">por persona</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Button 
                      className="w-full bg-cyan-600 hover:bg-cyan-700 flex items-center justify-center space-x-2"
                      onClick={() => handlePayment(cenote.name, cenote.amount)}
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>Pagar Ahora</span>
                    </Button>
                    <Button 
                      variant="outline"
                      className="w-full flex items-center justify-center space-x-2"
                      onClick={() => handleAddToCart(
                        cenote.name, 
                        cenote.name === 'Snorkel' ? 'snorkel' : 'cenote', 
                        cenote.amount,
                        'mxn'
                      )}
                    >
                      <ShoppingCart className="h-4 w-4" />
                      <span>Agregar al Carrito</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tours Especiales */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Tours Especiales
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {tours.map((tour, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-2xl text-cyan-700">{tour.title}</CardTitle>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{tour.duration}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Incluye:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-600">
                        {tour.includes.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="text-3xl font-bold text-cyan-600">{tour.price}</div>
                      <div className="space-y-2">
                        {tour.paymentEnabled ? (
                          <>
                            <Button 
                              className="bg-cyan-600 hover:bg-cyan-700 flex items-center space-x-2"
                              onClick={() => {
                                if (tour.title === "Experiencia VIP Cenotes") {
                                  setIsVipFormOpen(true);
                                } else {
                                  handlePayment(tour.title, tour.amount);
                                }
                              }}
                            >
                              <CreditCard className="h-4 w-4" />
                              <span>Pagar Ahora</span>
                            </Button>
                            <Button 
                              variant="outline"
                              className="w-full flex items-center justify-center space-x-2"
                              onClick={() => handleAddToCart(tour.title, 'tour', tour.amount)}
                            >
                              <ShoppingCart className="h-4 w-4" />
                              <span>Agregar al Carrito</span>
                            </Button>
                          </>
                        ) : (
                          <Button className="bg-cyan-600 hover:bg-cyan-700">
                            Más Información
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <Waves className="h-10 w-10 text-cyan-400" />
          </div>
          <h4 className="text-xl font-bold mb-2">Cenotes Riviera Maya</h4>
          <p className="text-gray-400 mb-4">
            Tu aventura subacuática te espera en los cenotes más espectaculares de México
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <span>📧 info@cenotesriviera.com</span>
            <span>📱 +52 984 123 4567</span>
            <span>📍 Playa del Carmen, Q. Roo</span>
          </div>
        </div>
      </footer>

      <VipExperienceForm 
        isOpen={isVipFormOpen} 
        onClose={() => setIsVipFormOpen(false)} 
      />
      
      <SnorkelQuantityForm
        isOpen={isSnorkelFormOpen}
        onClose={() => setIsSnorkelFormOpen(false)}
        onSubmit={handleSnorkelSubmit}
      />
    </div>
  );
};

export default CenotesLanding;
