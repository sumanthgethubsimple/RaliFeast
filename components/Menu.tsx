import React, { useEffect, useState } from 'react';
import { MenuItem, CartItem } from '../types';
import { Sparkles, ShoppingBag, Plus, Minus, Search, Loader2 } from 'lucide-react';
import { getStationFoodRecommendations } from '../services/geminiService';

interface Props {
  station: string;
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  onProceed: () => void;
}

const DEFAULT_MENU: MenuItem[] = [
  { id: '1', name: 'Veg Biryani', description: 'Aromatic basmati rice with fresh vegetables and spices.', price: 180, isVeg: true },
  { id: '2', name: 'Chicken Biryani', description: 'Classic hyderabadi style chicken biryani.', price: 250, isVeg: false },
  { id: '3', name: 'Curd Rice', description: 'Soothing curd rice with pomegranate and tadka.', price: 100, isVeg: true },
  { id: '4', name: 'Chapati & Curry', description: '3 soft chapatis with vegetable curry of the day.', price: 120, isVeg: true },
  { id: '5', name: 'Thali (Standard)', description: 'Rice, Dal, Curry, Chapati, Sweet, Pickle.', price: 200, isVeg: true },
];

const Menu: React.FC<Props> = ({ station, cart, addToCart, removeFromCart, onProceed }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(DEFAULT_MENU);
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiFetched, setAiFetched] = useState(false);
  const [filter, setFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Load AI recommendations on mount if station is provided
  useEffect(() => {
    const fetchAIRecommendations = async () => {
      if (!station || aiFetched) return;
      
      setLoadingAI(true);
      try {
        const recommendations = await getStationFoodRecommendations(station);
        if (recommendations.length > 0) {
          // Add AI items to the top of the menu
          setMenuItems(prev => [...recommendations, ...prev]);
        }
      } catch (err) {
        console.error("Error fetching AI menu", err);
      } finally {
        setLoadingAI(false);
        setAiFetched(true);
      }
    };

    fetchAIRecommendations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [station]);

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const getQuantity = (id: string) => cart.find(i => i.id === id)?.quantity || 0;

  const filteredMenu = menuItems.filter(item => {
    const matchesFilter = filter === 'all' 
      ? true 
      : filter === 'veg' 
        ? item.isVeg 
        : !item.isVeg;
        
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header / Filter */}
      <div className="mb-4 space-y-3">
        <h2 className="text-xl font-bold text-slate-800">Menu at {station}</h2>
        
        {loadingAI && (
          <div className="bg-purple-50 text-purple-700 p-3 rounded-lg text-sm flex items-center gap-2 animate-pulse border border-purple-100">
            <Sparkles className="w-4 h-4" />
            <span>Finding local specialties for you...</span>
          </div>
        )}

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search for food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm transition-all"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {['all', 'veg', 'non-veg'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors whitespace-nowrap ${
                filter === f 
                  ? 'bg-slate-800 text-white' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Menu List */}
      <div className="flex-1 overflow-y-auto pb-24 space-y-4">
        {filteredMenu.length > 0 ? (
          filteredMenu.map(item => (
            <div key={item.id} className={`bg-white p-4 rounded-xl border ${item.isRecommended ? 'border-purple-200 shadow-sm' : 'border-slate-100'} flex gap-4 transition-all hover:border-blue-200`}>
              <div className="flex-1">
                <div className="flex items-start gap-2">
                  {item.isRecommended && <Sparkles className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />}
                  <div>
                    <div className="flex items-center gap-2">
                      <img 
                        src={item.isVeg 
                          ? "https://img.icons8.com/color/48/vegetarian-food-symbol.png" 
                          : "https://img.icons8.com/color/48/non-vegetarian-food-symbol.png"}
                        alt={item.isVeg ? "Veg" : "Non-Veg"}
                        className="w-4 h-4"
                      />
                      <h3 className="font-semibold text-slate-800">{item.name}</h3>
                    </div>
                    <p className="text-sm text-slate-500 mt-1 leading-relaxed">{item.description}</p>
                    <p className="text-slate-900 font-bold mt-2">₹{item.price}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center min-w-[80px]">
                {getQuantity(item.id) === 0 ? (
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-white text-blue-600 border border-blue-200 font-bold py-2 px-6 rounded-lg shadow-sm hover:bg-blue-50 active:scale-95 transition-all text-sm uppercase"
                  >
                    Add
                  </button>
                ) : (
                  <div className="flex items-center bg-blue-50 rounded-lg border border-blue-100">
                    <button onClick={() => removeFromCart(item.id)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-l-lg">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-blue-700 w-6 text-center text-sm">{getQuantity(item.id)}</span>
                    <button onClick={() => addToCart(item)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-r-lg">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10">
            <div className="inline-flex bg-slate-100 p-4 rounded-full mb-3">
              <Search className="w-6 h-6 text-slate-400" />
            </div>
            <p className="text-slate-500">No food items found matching "{searchQuery}"</p>
          </div>
        )}
      </div>

      {/* Cart Float */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-4 right-4 max-w-lg mx-auto">
          <button
            onClick={onProceed}
            className="w-full bg-green-600 hover:bg-green-700 text-white p-4 rounded-xl shadow-xl flex items-center justify-between group transition-all"
          >
            <div className="flex items-col text-left">
               <div className="text-xs opacity-90 uppercase tracking-wider font-semibold">{cartCount} Items</div>
               <div className="font-bold text-lg">₹{cartTotal}</div>
            </div>
            <div className="flex items-center gap-2 font-bold">
              View Cart & Pay <ShoppingBag className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default Menu;