import React from 'react';
import { OrderDetails, CartItem } from '../types';
import { CheckCircle, TrainFront, MapPin, User, ArrowLeft, Clock } from 'lucide-react';

interface Props {
  details: OrderDetails;
  cart: CartItem[];
  onBack: () => void;
  onConfirm: () => void;
  isSubmitting: boolean;
}

const OrderSummary: React.FC<Props> = ({ details, cart, onBack, onConfirm, isSubmitting }) => {
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = 20;
  const grandTotal = total + deliveryFee;

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 mb-6">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-full">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-bold text-slate-800">Checkout</h2>
      </div>

      <div className="flex-1 overflow-y-auto pb-24 space-y-6">
        {/* Delivery Details Card */}
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Delivery To</h3>
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                <TrainFront className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-slate-800">{details.trainNumber}</p>
                <p className="text-sm text-slate-500">{details.coachType}</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="bg-orange-50 p-2 rounded-lg text-orange-600">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-slate-800">{details.station}</p>
                <p className="text-sm text-slate-500">Boarding Station</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="bg-green-50 p-2 rounded-lg text-green-600">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-slate-800">{details.phoneNumber}</p>
                {details.locationDescription && (
                   <p className="text-sm text-slate-500">"{details.locationDescription}"</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Item Summary */}
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
           <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Order Items</h3>
           <div className="space-y-3">
             {cart.map(item => (
               <div key={item.id} className="flex justify-between items-center text-sm">
                 <div className="flex items-center gap-2">
                   <div className="w-6 h-6 bg-slate-100 rounded flex items-center justify-center text-xs font-bold text-slate-600">
                     {item.quantity}x
                   </div>
                   <span className="text-slate-700 font-medium">{item.name}</span>
                 </div>
                 <span className="text-slate-800 font-semibold">₹{item.price * item.quantity}</span>
               </div>
             ))}
           </div>
           <div className="border-t border-dashed border-slate-200 my-4"></div>
           
           <div className="space-y-2 text-sm">
             <div className="flex justify-between text-slate-500">
               <span>Item Total</span>
               <span>₹{total}</span>
             </div>
             <div className="flex justify-between text-slate-500">
               <span>Delivery Fee</span>
               <span>₹{deliveryFee}</span>
             </div>
             <div className="flex justify-between text-slate-900 font-bold text-lg pt-2">
               <span>To Pay</span>
               <span>₹{grandTotal}</span>
             </div>
           </div>
        </div>

        {/* Warning */}
        <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 flex gap-3">
           <Clock className="w-5 h-5 text-yellow-600 flex-shrink-0" />
           <p className="text-sm text-yellow-800">
             Your food will be delivered at <strong>{details.station}</strong>. Please stay near the door or the specified location when the train halts.
           </p>
        </div>
      </div>

      {/* Pay Button */}
      <div className="fixed bottom-6 left-4 right-4 max-w-lg mx-auto">
        <button
          onClick={onConfirm}
          disabled={isSubmitting}
          className="w-full bg-slate-900 hover:bg-black text-white p-4 rounded-xl shadow-xl font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-70 transition-all"
        >
          {isSubmitting ? (
            <>Processing...</>
          ) : (
            <>Place Order &bull; ₹{grandTotal}</>
          )}
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;