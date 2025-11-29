import React, { useState } from 'react';
import { CoachType, OrderDetails } from '../types';
import { TrainFront, MapPin, Armchair, Phone } from 'lucide-react';

interface Props {
  onSubmit: (details: OrderDetails) => void;
  initialValues?: Partial<OrderDetails>;
}

const TrainDetailsForm: React.FC<Props> = ({ onSubmit, initialValues }) => {
  const [trainNumber, setTrainNumber] = useState(initialValues?.trainNumber || '');
  const [coachType, setCoachType] = useState<CoachType>(initialValues?.coachType || CoachType.GENERAL);
  const [station, setStation] = useState(initialValues?.station || '');
  const [locationDescription, setLocationDescription] = useState(initialValues?.locationDescription || '');
  const [phoneNumber, setPhoneNumber] = useState(initialValues?.phoneNumber || '');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trainNumber || !station || !phoneNumber) {
      setError('Please fill in all required fields.');
      return;
    }
    if (phoneNumber.length < 10) {
      setError('Please enter a valid phone number.');
      return;
    }
    setError('');
    onSubmit({
      trainNumber,
      coachType,
      station,
      locationDescription,
      phoneNumber
    });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <TrainFront className="w-6 h-6 text-blue-600" />
        Travel Details
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Train Number */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Train Number *</label>
          <input
            type="number"
            value={trainNumber}
            onChange={(e) => setTrainNumber(e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            placeholder="e.g. 12727"
          />
        </div>

        {/* Coach Type */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Coach Type *</label>
          <div className="relative">
            <Armchair className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            <select
              value={coachType}
              onChange={(e) => setCoachType(e.target.value as CoachType)}
              className="w-full p-3 pl-10 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none"
            >
              {Object.values(CoachType).map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Station */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Boarding Station *</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={station}
              onChange={(e) => setStation(e.target.value)}
              className="w-full p-3 pl-10 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="e.g. Guntur, Vijayawada"
            />
          </div>
        </div>

        {/* Location Description */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Exact Location / Seat Description <span className="text-slate-400 text-xs font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            value={locationDescription}
            onChange={(e) => setLocationDescription(e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="e.g. Near Door, Middle Seat, Wearing Red Shirt"
          />
          <p className="text-xs text-slate-500 mt-1">Helps the delivery partner find you without a PNR.</p>
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
          <div className="relative">
            <Phone className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full p-3 pl-10 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="e.g. 9876543210"
            />
          </div>
        </div>

        {error && (
          <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-600/20 active:scale-95 transition-all"
        >
          See Menu & Order
        </button>
      </form>
    </div>
  );
};

export default TrainDetailsForm;