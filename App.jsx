```react
import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, Search, MessageCircle, X, Star, 
  ChevronRight, ShieldCheck, Truck, CreditCard,
  Trash2, CheckCircle2, ShoppingBag, Sparkles, Send,
  Activity, Zap, Globe, Cpu, BarChart3, Settings, ArrowUpRight,
  Menu, Smartphone, Monitor
} from 'lucide-react';

const App = () => {
  // Inventory (Wish-sourced trending items)
  const [products] = useState([
    { id: 1, name: "Galaxy Projector v4.0", wishPrice: 12.00, price: 39.99, category: "Home Tech", image: "🌌", description: "Transform any room into a deep-space nebula." },
    { id: 2, name: "Anti-Gravity Humidifier", wishPrice: 15.50, price: 45.00, category: "Wellness", image: "💧", description: "Optical illusion water drops flowing upward." },
    { id: 3, name: "Magnetic Levitation Bulb", wishPrice: 22.00, price: 89.00, category: "Decor", image: "💡", description: "A floating lightbulb powered by induction." },
    { id: 4, name: "Cyberpunk LED Visor", wishPrice: 8.00, price: 29.99, category: "Apparel", image: "🕶️", description: "Dual LED controls with 7 futuristic colors." }
  ]);

  const [cart, setCart] = useState([]);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Helper for responsive padding/sizing
  const containerPadding = "px-4 sm:px-6 lg:px-12";

  return (
    <div className="min-h-screen bg-white font-sans text-black overflow-x-hidden">
      {/* 1. RESPONSIVE TOP BAR */}
      <div className="bg-black text-white py-2 px-4 text-[9px] sm:text-[10px] font-bold tracking-[0.2em] text-center uppercase">
        <span className="animate-pulse mr-2">●</span> Global Neural-Link Shipping Active
      </div>

      {/* 2. RESPONSIVE NAVIGATION */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-black/5">
        <div className={`max-w-7xl mx-auto h-16 sm:h-20 flex items-center justify-between ${containerPadding}`}>
          
          {/* Logo Area */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-black rounded-full flex items-center justify-center text-white shrink-0">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-base sm:text-xl font-black tracking-tighter leading-none">STELLARCART</h1>
              <p className="text-[8px] sm:text-[10px] font-bold tracking-[0.2em] text-slate-400">.SHOP</p>
            </div>
          </div>
          
          {/* Desktop Search */}
          <div className="hidden lg:flex flex-1 max-w-md mx-12 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search cosmic gear..." 
              className="w-full pl-11 pr-4 py-2.5 bg-slate-100 border-none rounded-full focus:ring-1 focus:ring-black text-sm"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button 
              onClick={() => setIsAdminMode(!isAdminMode)}
              className="hidden md:flex text-[10px] font-bold border border-black/10 px-4 py-2 rounded-full hover:bg-black hover:text-white transition-all items-center gap-2"
            >
              <Cpu className="w-3 h-3" /> {isAdminMode ? 'EXIT ADMIN' : 'AI ADMIN'}
            </button>
            
            <button className="relative p-2 hover:bg-slate-50 rounded-full transition-colors">
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              {cart.length > 0 && (
                <span className="absolute top-1 right-1 bg-black text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {cart.length}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-slate-50 rounded-full"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-100 p-6 space-y-6 animate-in slide-in-from-top-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-3 bg-slate-100 rounded-xl outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => {setIsAdminMode(true); setIsMobileMenuOpen(false);}} className="p-4 bg-slate-50 rounded-2xl text-xs font-bold flex flex-col items-center gap-2">
                <Cpu className="w-5 h-5" /> Admin
              </button>
              <button className="p-4 bg-slate-50 rounded-2xl text-xs font-bold flex flex-col items-center gap-2">
                <Globe className="w-5 h-5" /> Track
              </button>
            </div>
          </div>
        )}
      </nav>

      {isAdminMode ? (
        /* RESPONSIVE ADMIN DASHBOARD */
        <div className={`max-w-7xl mx-auto py-8 sm:py-12 ${containerPadding}`}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <h2 className="text-3xl sm:text-5xl font-black italic tracking-tighter uppercase">AI Logistics</h2>
              <p className="text-slate-400 text-sm sm:text-base">Managing Wish.com Sourcing</p>
            </div>
            <div className="bg-green-50 px-4 py-2 rounded-xl inline-flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs font-bold text-green-700 uppercase tracking-widest">Active Margin: 64%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="lg:col-span-2 bg-slate-50 p-6 sm:p-10 rounded-[2rem] border border-slate-100">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2 uppercase tracking-widest">
                <BarChart3 className="w-5 h-5" /> Inventory Health
              </h3>
              <div className="space-y-4">
                {products.map(p => (
                  <div key={p.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white rounded-2xl gap-2 shadow-sm">
                    <span className="font-bold text-sm">{p.name}</span>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-slate-400 italic">Sourced: ${p.wishPrice}</span>
                      <span className="font-black text-green-600">Profit: +${(p.price - p.wishPrice).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-black text-white p-8 rounded-[2rem] flex flex-col justify-center text-center">
              <Sparkles className="w-10 h-10 text-indigo-400 mx-auto mb-6" />
              <h3 className="text-2xl font-black mb-4">Gemini Auto-Pilot</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                I am currently re-calculating shipping corridors based on real-time cosmic weather and Wish vendor reliability.
              </p>
              <button className="w-full bg-white text-black py-4 rounded-2xl font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform">
                Sync API
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* RESPONSIVE STOREFRONT */
        <div className={`max-w-7xl mx-auto py-10 sm:py-20 ${containerPadding}`}>
          <header className="mb-12 sm:mb-24">
            <h2 className="text-5xl sm:text-7xl lg:text-9xl font-black tracking-tighter italic leading-[0.85] mb-6">
              FUTURE<br/>STOCK<span className="text-slate-200">.</span>
            </h2>
            <p className="text-slate-400 max-w-sm sm:max-w-md text-sm sm:text-base font-medium leading-relaxed">
              Premium futuristic technology sourced via global logistics networks. Curated for the modern digital pioneer.
            </p>
          </header>

          {/* GRID: 1 column on mobile, 2 on tablet, 4 on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 sm:gap-x-10 sm:gap-y-20">
            {products.map(product => (
              <div key={product.id} className="group flex flex-col h-full">
                <div className="aspect-[3/4] bg-slate-50 rounded-[2rem] sm:rounded-[3rem] mb-6 flex items-center justify-center text-7xl sm:text-8xl transition-all duration-500 group-hover:bg-slate-100 group-hover:rounded-[1.5rem] relative overflow-hidden border border-slate-50">
                  <span className="group-hover:scale-110 transition-transform duration-700 z-10">{product.image}</span>
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{product.category}</span>
                      <div className="flex items-center text-[10px] font-bold"><Star className="w-3 h-3 fill-current" /> 4.9</div>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight mb-2">{product.name}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 mb-4 italic">
                      {product.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                    <span className="text-xl sm:text-2xl font-black">${product.price.toFixed(2)}</span>
                    <button className="w-10 h-10 sm:w-12 sm:h-12 bg-black text-white rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* TRUST SECTION */}
          <section className="mt-24 sm:mt-40 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-slate-100 pt-16">
            <div className="text-center sm:text-left space-y-3">
              <ShieldCheck className="w-8 h-8 mx-auto sm:mx-0" />
              <h4 className="font-bold text-xs uppercase tracking-widest">Neural Encryption</h4>
              <p className="text-slate-400 text-xs leading-relaxed">Transactions secured by 256-bit quantum-safe encryption layers.</p>
            </div>
            <div className="text-center sm:text-left space-y-3">
              <Truck className="w-8 h-8 mx-auto sm:mx-0" />
              <h4 className="font-bold text-xs uppercase tracking-widest">Global Corridor</h4>
              <p className="text-slate-400 text-xs leading-relaxed">Door-to-door delivery from factory floors across the hemisphere.</p>
            </div>
            <div className="text-center sm:text-left space-y-3">
              <Sparkles className="w-8 h-8 mx-auto sm:mx-0" />
              <h4 className="font-bold text-xs uppercase tracking-widest">AI Verified</h4>
              <p className="text-slate-400 text-xs leading-relaxed">Every SKU is validated by Gemini for high-performance standards.</p>
            </div>
          </section>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-black text-white py-16 sm:py-24 mt-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs grayscale invert">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="w-8 h-8 fill-current" />
              <span className="text-2xl font-black tracking-tighter">STELLARCART.SHOP</span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed">
              The premier nexus for futuristic lifestyle technology. Bridging global manufacturing with the modern pioneer.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <div className="space-y-4">
              <h5 className="text-white">Shop</h5>
              <p className="hover:text-white cursor-pointer">Catalog</p>
              <p className="hover:text-white cursor-pointer">Wish Sync</p>
            </div>
            <div className="space-y-4">
              <h5 className="text-white">Legal</h5>
              <p className="hover:text-white cursor-pointer">Privacy</p>
              <p className="hover:text-white cursor-pointer">Terms</p>
            </div>
            <div className="hidden sm:block space-y-4 text-green-500">
              <h5 className="text-white">Status</h5>
              <p className="flex items-center gap-2">● Systems OK</p>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING ACTION BUTTON */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-14 h-14 bg-black text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all border border-white/20"
        >
          {isChatOpen ? <X /> : <Sparkles className="w-6 h-6" />}
        </button>
      </div>

      {isChatOpen && (
        <div className="fixed bottom-24 right-6 left-6 sm:left-auto sm:w-96 bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl z-50 overflow-hidden animate-in slide-in-from-bottom-8">
          <div className="bg-black text-white p-6 flex justify-between items-center">
            <div className="flex items-center gap-2 italic">
              <Zap className="w-4 h-4 text-indigo-400 fill-current" />
              <span className="font-bold text-sm tracking-tighter uppercase">Gemini Store AI</span>
            </div>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>
          <div className="p-8 text-sm text-slate-600 leading-relaxed font-medium">
            "Welcome to Stellarcart. I am currently monitoring Wish.com logistics corridors to ensure your gear arrives at warp speed. How can I assist your mission today?"
          </div>
          <div className="px-8 pb-8">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
              <input type="text" placeholder="Type a message..." className="bg-transparent border-none outline-none text-xs w-full" />
              <Send className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

```
