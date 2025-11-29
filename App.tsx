import React, { useState } from 'react';
import { OrderDetails, MenuItem, CartItem } from './types';
import TrainDetailsForm from './components/TrainDetailsForm';
import Menu from './components/Menu';
import OrderSummary from './components/OrderSummary';
import SuccessScreen from './components/SuccessScreen';
import { Utensils } from 'lucide-react';

enum Step {
  DETAILS = 'details',
  MENU = 'menu',
  SUMMARY = 'summary',
  SUCCESS = 'success'
}

const App: React.FC = () => {
  const [step, setStep] = useState<Step>(Step.DETAILS);
  const [details, setDetails] = useState<OrderDetails | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDetailsSubmit = (data: OrderDetails) => {
    setDetails(data);
    setStep(Step.MENU);
  };

  const handleAddToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.id !== itemId);
    });
  };

  const handlePlaceOrder = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(Step.SUCCESS);
      setCart([]);
    }, 1500);
  };

  const resetApp = () => {
    setDetails(null);
    setCart([]);
    setStep(Step.DETAILS);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl overflow-hidden flex flex-col relative">
        
        {/* Header */}
        <header className="bg-slate-900 text-white p-4 pt-6 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold tracking-tight">RailFeast</h1>
            </div>
            {step === Step.MENU && details && (
              <div className="text-xs text-slate-400 text-right">
                <p>Train: <span className="text-white font-medium">{details.trainNumber}</span></p>
                <p className="truncate max-w-[120px]">{details.station}</p>
              </div>
            )}
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-4 pb-24 overflow-y-auto">
          {step === Step.DETAILS && (
            <div className="animate-fade-in space-y-4">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-6">
                <p className="text-blue-800 text-sm font-medium">
                  👋 Welcome! Order food directly to your seat without a PNR number.
                </p>
              </div>
              <TrainDetailsForm onSubmit={handleDetailsSubmit} initialValues={details || {}} />
            </div>
          )}

          {step === Step.MENU && details && (
            <div className="animate-slide-up h-full">
              <Menu 
                station={details.station} 
                cart={cart}
                addToCart={handleAddToCart}
                removeFromCart={handleRemoveFromCart}
                onProceed={() => setStep(Step.SUMMARY)}
              />
            </div>
          )}

          {step === Step.SUMMARY && details && (
            <div className="animate-slide-up h-full">
              <OrderSummary 
                details={details}
                cart={cart}
                onBack={() => setStep(Step.MENU)}
                onConfirm={handlePlaceOrder}
                isSubmitting={isSubmitting}
              />
            </div>
          )}

          {step === Step.SUCCESS && details && (
            <SuccessScreen details={details} onReset={resetApp} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;