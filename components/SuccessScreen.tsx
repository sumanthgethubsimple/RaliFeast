import React from 'react';
import { CheckCircle, ChefHat } from 'lucide-react';
import { OrderDetails } from '../types';

interface Props {
  details: OrderDetails;
  onReset: () => void;
}

const SuccessScreen: React.FC<Props> = ({ details, onReset }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-fade-in">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4">
        <CheckCircle className="w-12 h-12 text-green-600" />
      </div>
      
      <h2 className="text-2xl font-bold text-slate-900">Order Confirmed!</h2>
      
      <p className="text-slate-600 max-w-xs">
        Your food is being prepared. It will be delivered to <strong>{details.trainNumber}</strong> at <strong>{details.station}</strong>.
      </p>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 w-full max-w-xs">
        <div className="flex items-center gap-3">
           <div className="bg-orange-100 p-2 rounded-lg">
             <ChefHat className="w-6 h-6 text-orange-600" />
           </div>
           <div className="text-left">
             <p className="text-xs text-slate-500 uppercase font-bold">Estimated Delivery</p>
             <p className="text-slate-900 font-bold">When train arrives</p>
           </div>
        </div>
      </div>

      <button 
        onClick={onReset}
        className="mt-8 text-blue-600 font-medium hover:text-blue-800"
      >
        Order More Food
      </button>
    </div>
  );
};

export default SuccessScreen;