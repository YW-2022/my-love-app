import React, { useState, useEffect, useMemo } from 'react';
import { 
  AreaChart,
  Area,
  ResponsiveContainer
} from 'recharts';
import { 
  Search, 
  User, 
  TrendingUp, 
  Bell, 
  Briefcase,
  Activity,
  ArrowLeft,
  Heart,
  ShieldCheck,
  Utensils,
  Bike,
  Sparkles,
  Ticket,
  Coins
} from 'lucide-react';

const App = () => {
  // Core Financial Data
  const STOCK_TICKER = "ILJ";
  const SHARES = 1314;
  const AVG_COST = 520.00;
  
  // App Navigation & Modal States
  const [currentPage, setCurrentPage] = useState('stock'); 
  const [currentPrice, setCurrentPrice] = useState(520.00);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  // Real-time price fluctuation simulation
  useEffect(() => {
    const timer = setInterval(() => {
      const fluctuation = (Math.random() - 0.5) * 0.15;
      setCurrentPrice(prev => parseFloat((prev + fluctuation).toFixed(2)));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const marketValue = useMemo(() => (currentPrice * SHARES).toFixed(2), [currentPrice]);

  const chartData = useMemo(() => {
    const base = 515;
    return Array.from({ length: 40 }, (_, i) => ({
      time: i,
      value: base + Math.sin(i * 0.5) * 5 + (Math.random() * 3)
    }));
  }, []);

  // --- Milestone Memory Data ---
  const memories = [
    {
      id: 1,
      title: "The Shellfish Gesture",
      content: "At that Indian restaurant in Shanghai, you quietly peeled the crab for me. It was in that small, caring gesture that I felt my heart skip a beat.",
      date: "Late 2023",
      icon: <Utensils className="text-orange-500" size={18} />,
    },
    {
      id: 2,
      title: "Love Story in Singapore",
      content: "During the Taylor Swift Eras Tour, as the music soared, I chose that moment to tell you how I felt. You're my only Love Story.",
      date: "March 2024",
      icon: <Ticket className="text-pink-400" size={18} />,
    },
    {
      id: 3,
      title: "Riding by Erhai Lake",
      content: "Exploring Dali together was a dream. Cycling around Erhai Lake with the wind in our hair brought us closer with every pedal.",
      date: "May 2024",
      icon: <Bike className="text-green-400" size={18} />,
    },
    {
      id: 4,
      title: "The Magic Beginning",
      content: "New Year's Day at Disneyland. Amidst the fairy tales and fireworks, we officially started our journey as 'us'.",
      date: "Jan 1, 2025",
      icon: <Sparkles className="text-yellow-400" size={18} />,
    }
  ];

  const filteredMemories = useMemo(() => {
    return memories.filter(m => 
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="flex justify-center bg-[#0e0e0e] h-screen text-white font-sans overflow-hidden">
      <div className="w-full max-w-md bg-black h-full flex flex-col relative shadow-2xl overflow-hidden">
        
        {/* Top Status & Navigation Bar */}
        <div className="flex-none z-30 bg-black/40 backdrop-blur-md">
          <div className="px-6 pt-4 flex justify-between items-center text-[11px] font-black opacity-60">
            <span>9:41</span>
            <div className="flex gap-1.5 items-center">
              <Activity size={12} />
              <div className="w-5 h-2.5 border border-white/30 rounded-sm"></div>
            </div>
          </div>
          <nav className="px-6 py-4 flex justify-between items-center">
            <ArrowLeft 
              size={24} 
              className={`cursor-pointer transition-opacity ${currentPage === 'stock' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              onClick={() => setCurrentPage('stock')}
            />
            <div className="flex gap-5">
              <Search size={22} className={currentPage === 'search' ? 'text-orange-500' : 'text-zinc-400'} onClick={() => setCurrentPage('search')} />
              <Bell size={22} className={isAlertModalOpen ? 'text-orange-500' : 'text-zinc-400'} onClick={() => setIsAlertModalOpen(true)} />
              <User size={22} className={currentPage === 'profile' ? 'text-orange-500' : 'text-zinc-400'} onClick={() => setCurrentPage('profile')} />
            </div>
          </nav>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {currentPage === 'stock' && (
            <div className="animate-in fade-in duration-500 pb-32">
              <header className="px-6 mt-4">
                <p className="text-sm font-bold text-zinc-500 mb-1">{STOCK_TICKER}</p>
                <h1 className="text-4xl font-black tracking-tight uppercase">ILOVEJXY</h1>
                <div className="mt-3">
                  <span className="text-4xl font-black">${currentPrice.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                  <div className="flex gap-2 mt-2 font-bold text-sm text-orange-500 items-center">
                    <TrendingUp size={14} />
                    <span>$5.20 (1.00%) Today</span>
                  </div>
                </div>
              </header>

              <div className="w-full h-64 mt-6">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF5000" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#FF5000" stopOpacity={0}/>
                      </linearGradient>

                    </defs>
                    <Area type="monotone" dataKey="value" stroke="#FF5000" strokeWidth={3} fill="url(#colorVal)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <section className="px-6 mt-8">
                <div className="text-xl font-black mb-6">Position Details</div>
                <div className="grid grid-cols-2 gap-y-8">
                  <div className="flex flex-col">
                    <span className="text-zinc-500 text-xs font-bold uppercase">Shares</span>
                    <span className="text-lg font-black">{SHARES.toLocaleString()}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-500 text-xs font-bold uppercase">Market Value</span>
                    <span className="text-lg font-black">${parseFloat(marketValue).toLocaleString()}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-500 text-xs font-bold uppercase">Avg Cost</span>
                    <span className="text-lg font-black">${AVG_COST.toFixed(2)}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-500 text-xs font-bold uppercase">Portfolio Diversity</span>
                    <span className="text-lg font-black text-orange-500">100.00%</span>
                  </div>
                </div>
              </section>

              <div className="px-6 mt-12">
                <button 
                  onClick={() => setIsTradeModalOpen(true)}
                  className="w-full bg-orange-500 text-black font-black py-4 rounded-full text-lg shadow-lg active:scale-95 transition-transform"
                >
                  Trade {STOCK_TICKER}
                </button>
              </div>
            </div>
          )}

          {currentPage === 'search' && (
            <div className="animate-in slide-in-from-bottom duration-500 pb-32 px-6 pt-2">
              <div className="bg-zinc-900 rounded-2xl flex items-center px-4 py-4 gap-3 border border-zinc-800">
                <Search size={20} className="text-zinc-500" />
                <input 
                  placeholder="Search heartbeats..." 
                  className="bg-transparent border-none outline-none text-white w-full text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="mt-8 space-y-4">
                {filteredMemories.map(item => (
                  <div key={item.id} className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 transition-all hover:bg-zinc-900/60">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center border border-zinc-800">{item.icon}</div>
                      <h4 className="font-black text-white">{item.title}</h4>
                    </div>
                    <p className="text-sm text-zinc-400 italic leading-relaxed">"{item.content}"</p>
                    <p className="text-[10px] text-zinc-600 font-bold mt-4 uppercase tracking-widest">{item.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentPage === 'profile' && (
            <div className="animate-in slide-in-from-right duration-500 px-6 pb-32 flex flex-col items-center pt-10">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-orange-600 to-yellow-400 p-1 mb-6 shadow-2xl">
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                  <Heart className="text-orange-500" size={40} fill="currentColor" />
                </div>
              </div>
              <h2 className="text-2xl font-black tracking-tight">Dedicated Investor</h2>
              <p className="text-orange-500 font-black text-xs tracking-widest mt-1 uppercase">EST. 2026</p>
              <div className="w-full mt-10 bg-zinc-900/40 border border-zinc-800 rounded-3xl p-8 italic text-sm text-zinc-400 text-center leading-relaxed">
                "To the world, JXY is just a name; but to me, JXY is my whole universe."
              </div>
              
              <div className="w-full mt-6 space-y-3">
                 <div className="bg-zinc-900/20 p-4 rounded-2xl flex justify-between items-center border border-zinc-900">
                    <span className="text-xs font-bold text-zinc-500">Investment Status</span>
                    <span className="text-xs font-black text-green-500 uppercase">Long Term Only</span>
                 </div>
                 <div className="bg-zinc-900/20 p-4 rounded-2xl flex justify-between items-center border border-zinc-900">
                    <span className="text-xs font-bold text-zinc-500">Risk Profile</span>
                    <span className="text-xs font-black text-orange-500 uppercase">All In</span>
                 </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Tab Navigation */}
        <div className="flex-none bg-black/80 backdrop-blur-xl border-t border-zinc-900 h-20 flex justify-around items-center px-4 z-50">
          <TrendingUp size={24} onClick={() => setCurrentPage('stock')} className={currentPage === 'stock' ? "text-orange-500" : "text-white opacity-40"} />
          <Search size={24} onClick={() => setCurrentPage('search')} className={currentPage === 'search' ? "text-orange-500" : "text-white opacity-40"} />
          <Briefcase size={24} onClick={() => setIsWalletModalOpen(true)} className={isWalletModalOpen ? "text-orange-500" : "text-white opacity-40"} />
          <User size={24} onClick={() => setCurrentPage('profile')} className={currentPage === 'profile' ? "text-orange-500" : "text-white opacity-40"} />
        </div>

        {/* Modal: Wallet/Store */}
        {isWalletModalOpen && (
          <div className="absolute inset-0 bg-black/90 flex items-end z-[100] animate-in fade-in" onClick={() => setIsWalletModalOpen(false)}>
            <div className="w-full bg-zinc-900 rounded-t-[2.5rem] p-8 animate-in slide-in-from-bottom" onClick={e => e.stopPropagation()}>
               <div className="w-12 h-1.5 bg-zinc-700 rounded-full mx-auto mb-8"></div>
               <h2 className="text-2xl font-black mb-6 flex items-center gap-3"><Coins className="text-yellow-500" /> Love Vault</h2>
               <div className="space-y-4 mb-10">
                 {[520, 1314, 9999].map(amt => (
                   <div key={amt} className="bg-black/40 border border-zinc-800 p-5 rounded-2xl flex justify-between items-center">
                     <span className="text-xl font-black">{amt} Coins</span>
                     <button className="bg-orange-500 text-black font-black px-5 py-2 rounded-xl text-xs uppercase">Claim</button>
                   </div>
                 ))}
               </div>
               <button onClick={() => setIsWalletModalOpen(false)} className="w-full border border-zinc-800 text-zinc-500 font-black py-4 rounded-full">Back</button>
            </div>
          </div>
        )}

        {/* Modal: Locked Trade */}
        {isTradeModalOpen && (
          <div className="absolute inset-0 bg-black/90 flex items-end z-[100] animate-in fade-in" onClick={() => setIsTradeModalOpen(false)}>
            <div className="w-full bg-zinc-900 rounded-t-[2.5rem] p-10 text-center animate-in slide-in-from-bottom" onClick={e => e.stopPropagation()}>
               <ShieldCheck size={56} className="text-orange-500 mx-auto mb-6" />
               <h2 className="text-2xl font-black mb-4">Position Locked</h2>
               <p className="text-zinc-400 mb-10 italic">"This investment is for a lifetime and cannot be sold or liquidated."</p>
               <button onClick={() => setIsTradeModalOpen(false)} className="w-full bg-orange-500 text-black font-black py-4 rounded-full text-lg">HODL Forever</button>
            </div>
          </div>
        )}

        {/* Modal: Alerts */}
        {isAlertModalOpen && (
          <div className="absolute inset-0 bg-black/95 flex items-center justify-center p-8 z-[100] animate-in zoom-in" onClick={() => setIsAlertModalOpen(false)}>
            <div className="w-full bg-zinc-900 border border-zinc-800 rounded-[3rem] p-10 text-center" onClick={e => e.stopPropagation()}>
              <Bell size={48} className="text-orange-500 mx-auto mb-6" />
              <h2 className="text-2xl font-black mb-2">{subscribed ? "Subscribed" : "Love Alerts"}</h2>
              <p className="text-zinc-500 mb-8 text-sm">Get notified immediately when JXY is thinking of you.</p>
              <button onClick={() => setSubscribed(true)} className="w-full bg-orange-500 text-black font-black py-4 rounded-2xl">
                {subscribed ? "Syncing Heartbeats..." : "Enable Notifications"}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default App;