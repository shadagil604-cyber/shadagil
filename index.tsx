
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, ShoppingCart, ShieldCheck, Zap, TrendingUp, Menu, X, ArrowRight, User, Globe, MessageSquare, ChevronLeft, ChevronRight, Phone, RotateCcw, Send, Bot, User as UserIcon, Loader2, ClipboardList, LogIn, Mail, Facebook, Github, Clock, Hash, CheckCircle2 } from 'lucide-react';
import { GAMES, PAYMENT_METHODS } from './constants';
import { Game, TopUpItem, PaymentMethod } from './types';
import { GoogleGenAI } from "@google/genai";

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};

const PROMOS = [
  {
    id: 1,
    title: "Mobile Legends: Cashback 10%",
    description: "Top up via QRIS dan dapatkan cashback instan ke saldo Anda. Waktu terbatas!",
    image: "https://awsimages.detik.net.id/community/media/visual/2021/11/07/jadwal-dan-link-live-streaming-mpli-mobile-legends_169.jpeg?w=1200",
    color: "from-blue-600/90",
    gameSlug: "mobile-legends"
  },
  {
    id: 2,
    title: "Bonus Robux Roblox",
    description: "Beli 800+ Robux dan dapatkan kesempatan memenangkan item avatar eksklusif.",
    image: "https://www.verizon.com/about/sites/default/files/styles/hero_tablet/public/2022-09/what-is-roblox-1-1230x690.webp",
    color: "from-red-600/90",
    gameSlug: "roblox"
  },
  {
    id: 3,
    title: "Genshin Impact: Welkin Moon",
    description: "Hadiah harian dengan nilai terbaik. Top up sekarang untuk petualangan tanpa henti.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvTKXRa3rN-9mrgmhtfecBOxDs3lw5pYNgSvfIbAX4kDXC8C-uHZGJspE&s=10",
    color: "from-teal-600/90",
    gameSlug: "genshin-impact"
  },
  {
    id: 4,
    title: "Honor of Kings: Spesial Peluncuran",
    description: "Bonus top up pertama hingga 100%. Jangan lewatkan pembukaan akbar sang raja!",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgybn9kDjB68lhiBBcykzQQIhku9wjzQ9G9Lcy6zBWbKgfXeS8_XM882s&s=10",
    color: "from-amber-600/90",
    gameSlug: "honor-of-kings"
  },
  {
    id: 5,
    title: "Zenless Zone Zero: Agen Baru",
    description: "Bersiaplah untuk New Eridu! Top up monochrome untuk Agen S-Rank.",
    image: "https://fastcdn.hoyoverse.com/content-v2/plat/124392/3ba9a74bbed3272ff0a14e861e1e8418_3950486150690489243.png",
    color: "from-indigo-600/90",
    gameSlug: "zenless-zone-zero"
  }
];

const RANDOM_NAMES = ["Ahm***", "Riz***", "Sya***", "Ind***", "Bud***", "Dew***", "Put***", "Gla***", "Fen***", "Ari***", "Bim***", "Can***", "Don***", "Eko***", "Far***", "Gia***", "Haf***", "Ikh***", "Jen***", "Kev***", "Lar***", "Muh***", "Nur***", "Okt***", "Pra***", "Qor***", "Raf***", "Suf***", "Tia***", "Uli***", "Vic***", "Wiw***", "Yud***", "Zul***", "Ady***", "Ben***", "Cik***", "Dwi***", "Eng***", "Fik***", "Gun***", "Her***", "Ira***", "Juk***", "Kun***", "Leo***", "Mar***", "Nan***", "Oki***", "Pio***", "Rey***", "Set***", "Tom***", "Wah***", "Yos***", "Zak***"];
const RANDOM_STATUS = ["Selesai", "Berhasil"];

const LoginModal: React.FC<{ isOpen: boolean, onClose: () => void }> = ({ isOpen, onClose }) => {
  const [method, setMethod] = useState<'social' | 'otp'>('social');
  const [contact, setContact] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (platform: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert(`Berhasil masuk dengan ${platform}!`);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-md glass rounded-[2.5rem] border-white/10 overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="absolute top-6 right-6">
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors"><X size={20} /></button>
        </div>

        <div className="p-10 pt-12">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-600/20">
              <Zap className="text-white fill-white" size={32} />
            </div>
            <h2 className="text-3xl font-extrabold mb-2 tracking-tight">Selamat Datang</h2>
            <p className="text-white/40 text-sm">Masuk untuk pengalaman transaksi lebih personal</p>
          </div>

          <div className="space-y-4">
            {method === 'social' ? (
              <>
                <button 
                  onClick={() => handleLogin('Google')}
                  className="w-full flex items-center justify-center gap-4 bg-white hover:bg-white/90 text-black font-bold py-4 rounded-2xl transition-all active:scale-95"
                >
                  <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
                  <span>Masuk dengan Google</span>
                </button>
                <button 
                  onClick={() => handleLogin('Facebook')}
                  className="w-full flex items-center justify-center gap-4 bg-[#1877F2] hover:bg-[#1877F2]/90 text-white font-bold py-4 rounded-2xl transition-all active:scale-95"
                >
                  <Facebook size={20} fill="white" />
                  <span>Masuk dengan Facebook</span>
                </button>
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                  <div className="relative flex justify-center"><span className="bg-[#0b0e14] px-4 text-[10px] font-bold text-white/20 uppercase tracking-widest">Atau gunakan</span></div>
                </div>
                <button 
                  onClick={() => setMethod('otp')}
                  className="w-full flex items-center justify-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-4 rounded-2xl transition-all"
                >
                  <Phone size={20} />
                  <span>Nomor HP / Kode OTP</span>
                </button>
              </>
            ) : (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div>
                  <label className="text-xs font-bold text-white/40 uppercase mb-3 block tracking-widest">WhatsApp / Email</label>
                  <input 
                    type="text" 
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Contoh: 08123456789 atau email@anda.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-white text-sm"
                  />
                </div>
                <button 
                  disabled={!contact || isLoading}
                  onClick={() => handleLogin('OTP')}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-3"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : <><MessageSquare size={18} /> <span>Kirim Kode OTP</span></>}
                </button>
                <button 
                  onClick={() => setMethod('social')}
                  className="w-full text-indigo-400 text-xs font-bold hover:text-indigo-300 transition-colors uppercase tracking-widest"
                >
                  ← Kembali ke Sosial Media
                </button>
              </div>
            )}
          </div>

          <p className="mt-10 text-center text-xs text-white/20">
            Dengan masuk, Anda menyetujui <span className="text-white/40 hover:text-white cursor-pointer underline">Ketentuan Layanan</span> & <span className="text-white/40 hover:text-white cursor-pointer underline">Kebijakan Privasi</span> kami.
          </p>
        </div>
      </div>
    </div>
  );
};

const Navbar: React.FC<{ onHome: () => void, onOpenLogin: () => void, onHistory: () => void }> = ({ onHome, onOpenLogin, onHistory }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLinkClick = (action?: () => void) => {
    setIsMobileMenuOpen(false);
    if (action) action();
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleLinkClick(onHome)}
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center group-hover:bg-indigo-500 transition-colors">
              <Zap className="text-white fill-white" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
              NEXUS<span className="text-indigo-400">TOPUP</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <button onClick={onHome} className="hover:text-white transition-colors">Beranda</button>
            <button onClick={onHistory} className="hover:text-white transition-colors">Riwayat Pesanan</button>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onOpenLogin}
              className="hidden sm:flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 transition-all text-sm font-semibold"
            >
              <User size={16} />
              <span>Masuk</span>
            </button>
            <button 
              className="md:hidden text-white/70 p-2 hover:bg-white/5 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          <div className="absolute right-0 top-0 bottom-0 w-[280px] bg-[#0b0e14] border-l border-white/10 shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="p-4 flex justify-between items-center border-b border-white/5">
              <span className="text-lg font-bold">Menu</span>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-4 flex flex-col gap-2">
              <button 
                onClick={() => handleLinkClick(onHome)}
                className="flex items-center gap-4 p-4 rounded-2xl hover:bg-indigo-600/10 text-white/70 hover:text-white transition-all group"
              >
                <Zap size={20} className="group-hover:text-indigo-400" />
                <span className="font-semibold">Beranda</span>
              </button>
              
              <button 
                className="flex items-center gap-4 p-4 rounded-2xl hover:bg-indigo-600/10 text-white/70 hover:text-white transition-all group"
                onClick={() => handleLinkClick(onHistory)}
              >
                <ClipboardList size={20} className="group-hover:text-indigo-400" />
                <span className="font-semibold">Riwayat Pesanan</span>
              </button>
            </div>

            <div className="absolute bottom-8 left-4 right-4">
              <button 
                className="w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-500 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-600/20"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenLogin();
                }}
              >
                <LogIn size={20} />
                <span>Masuk Sekarang</span>
              </button>
              <p className="text-center text-[10px] text-white/20 mt-4 uppercase tracking-widest font-bold">
                NexusTopup v2.0
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const HistoryView: React.FC = () => {
  const [searchTx, setSearchTx] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Mock history data
  const mockHistory = [
    { id: 'TXN-92841', game: 'Mobile Legends', item: 'Weekly Diamond Pass', price: 28000, date: '20 Okt 2024, 14:20', status: 'Berhasil' },
    { id: 'TXN-83712', game: 'Genshin Impact', item: 'Welkin Moon', price: 79000, date: '18 Okt 2024, 09:12', status: 'Berhasil' },
    { id: 'TXN-72109', game: 'Roblox', item: '800 Robux', price: 165000, date: '15 Okt 2024, 21:05', status: 'Berhasil' },
  ];

  const filteredHistory = useMemo(() => {
    if (!searchTx) return mockHistory;
    return mockHistory.filter(h => 
      h.id.toLowerCase().includes(searchTx.toLowerCase()) || 
      h.game.toLowerCase().includes(searchTx.toLowerCase())
    );
  }, [searchTx]);

  const handleTrack = () => {
    if (!searchTx) return;
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 1000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 pt-24 pb-32 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10 text-indigo-400">
          <Clock size={32} />
        </div>
        <h2 className="text-3xl font-extrabold mb-2">Riwayat Pesanan</h2>
        <p className="text-white/40">Lacak status transaksi Anda dengan memasukkan ID Transaksi</p>
      </div>

      <div className="mb-10 glass p-6 rounded-[2rem] border-white/10">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input 
              type="text" 
              value={searchTx}
              onChange={(e) => setSearchTx(e.target.value)}
              placeholder="Masukkan ID Transaksi (Contoh: TXN-92841)" 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white"
            />
          </div>
          <button 
            onClick={handleTrack}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 whitespace-nowrap"
          >
            {isSearching ? <Loader2 size={18} className="animate-spin" /> : <><Search size={18} /> Cari Pesanan</>}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredHistory.length > 0 ? (
          filteredHistory.map((order) => (
            <div key={order.id} className="glass rounded-2xl p-6 border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group hover:border-indigo-500/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <Hash size={24} />
                </div>
                <div>
                  <p className="font-bold text-white mb-0.5">{order.game}</p>
                  <p className="text-xs text-white/40">{order.item} • {order.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                <div className="text-left sm:text-right">
                  <p className="font-bold text-indigo-400 text-sm">{formatCurrency(order.price)}</p>
                  <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{order.date}</p>
                </div>
                <div className="flex items-center gap-1.5 bg-green-400/10 px-3 py-1.5 rounded-full border border-green-400/20">
                  <CheckCircle2 size={12} className="text-green-400" />
                  <span className="text-[10px] font-bold text-green-400 uppercase tracking-widest">{order.status}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 text-center glass rounded-3xl border-dashed border-white/10">
            <Search size={48} className="mx-auto text-white/5 mb-4" />
            <p className="text-white/40 font-medium">Transaksi tidak ditemukan</p>
          </div>
        )}

        <div className="py-12 text-center border-2 border-dashed border-white/5 rounded-3xl">
          <p className="text-white/20 text-sm font-medium">Masuk untuk melihat riwayat lengkap akun Anda</p>
          <button className="mt-4 text-indigo-400 text-xs font-bold uppercase tracking-widest hover:text-indigo-300 transition-colors">Lihat Semua Riwayat</button>
        </div>
      </div>
    </div>
  );
};

const Hero: React.FC<{ onSearch: (val: string) => void, searchQuery: string }> = ({ onSearch, searchQuery }) => {
  return (
    <div className="relative pt-32 pb-8 px-4 overflow-hidden text-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-indigo-600/20 blur-[120px] rounded-full -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8">
          <TrendingUp size={16} />
          <span>Promo Eksklusif untuk Para Gamers!</span>
        </div>
        
        <h1 className="text-4xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
          Tingkatkan Pengalaman <span className="gradient-text">Bermain</span> Anda
        </h1>
        
        <p className="text-white/60 text-base md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Platform tercepat dan terpercaya untuk top up kredit game favorit Anda. 
        </p>

        <div className="max-w-2xl mx-auto relative group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-indigo-400 transition-colors" size={20} />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Cari game, kategori, atau publisher..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-white placeholder:text-white/20"
          />
          {searchQuery && (
            <button 
              onClick={() => onSearch('')}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const PromoSlider: React.FC<{ onPromoClick: (slug: string) => void }> = ({ onPromoClick }) => {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const next = useCallback(() => {
    setCurrent((prev) => (prev === PROMOS.length - 1 ? 0 : prev + 1));
  }, []);

  const prev = () => {
    setCurrent((prev) => (prev === 0 ? PROMOS.length - 1 : prev - 1));
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (diff > 50) next();
    if (diff < -50) prev();
    setTouchStart(null);
  };

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="max-w-7xl mx-auto px-4 mb-16">
      <div 
        className="relative group overflow-hidden rounded-[2rem] border border-white/5 aspect-[4/5] sm:aspect-[16/7] md:aspect-[21/8]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div 
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {PROMOS.map((promo) => (
            <div 
              key={promo.id} 
              className="min-w-full h-full relative cursor-pointer"
              onClick={() => onPromoClick(promo.gameSlug)}
            >
              <img src={promo.image} className="w-full h-full object-cover" alt={promo.title} />
              
              <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent sm:bg-gradient-to-r ${promo.color} sm:via-black/60 sm:to-transparent`}></div>
              
              <div className="absolute inset-0 p-8 sm:p-10 md:p-16 flex flex-col justify-end sm:justify-center max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-[10px] sm:text-[11px] font-bold text-indigo-300 uppercase tracking-widest mb-4 w-fit backdrop-blur-sm">
                  <ShieldCheck size={14} />
                  Penawaran Terverifikasi
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3 sm:mb-4 leading-tight drop-shadow-lg">
                  {promo.title}
                </h2>
                <p className="text-white/90 text-sm sm:text-base md:text-lg mb-8 sm:mb-8 line-clamp-3 sm:line-clamp-none max-w-xl font-medium leading-relaxed drop-shadow-md">
                  {promo.description}
                </p>
                <div>
                  <button 
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm sm:text-base font-bold px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl hover:scale-105 transition-all shadow-xl shadow-indigo-600/30 active:scale-95 w-full sm:w-fit"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPromoClick(promo.gameSlug);
                    }}
                  >
                    Top Up Sekarang
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button onClick={prev} className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass border-white/20 items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100 z-10 shadow-lg">
          <ChevronLeft size={28} />
        </button>
        <button onClick={next} className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass border-white/20 items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100 z-10 shadow-lg">
          <ChevronRight size={28} />
        </button>

        <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {PROMOS.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrent(i)} 
              className={`h-2 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${
                current === i 
                ? 'w-8 sm:w-12 bg-white' 
                : 'w-2 sm:w-3 bg-white/30 hover:bg-white/50'
              }`} 
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const GameCard: React.FC<{ game: Game, onClick: () => void }> = ({ game, onClick }) => {
  return (
    <div className="group relative cursor-pointer game-card-hover transition-all duration-300" onClick={onClick}>
      <div className="aspect-[2/3] overflow-hidden rounded-2xl relative">
        <img src={game.image} alt={game.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100"></div>
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5">
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1 block">{game.category}</span>
          <h3 className="text-base sm:text-xl font-bold text-white mb-0.5 sm:mb-1 leading-tight">{game.name}</h3>
          <p className="text-[10px] sm:text-sm text-white/50">{game.publisher}</p>
        </div>
      </div>
      <div className="mt-2 sm:mt-3 flex items-center justify-between">
        <div className="flex -space-x-1.5 sm:-space-x-2">
          {[1, 2, 3].map(i => <div key={i} className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-[#0b0e14] bg-white/10"></div>)}
          <span className="text-[9px] sm:text-[10px] flex items-center justify-center text-white/40 pl-3 sm:pl-4 whitespace-nowrap">Proses Instan</span>
        </div>
        <ArrowRight className="text-indigo-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" size={18} />
      </div>
    </div>
  );
};

const ProductDetail: React.FC<{ game: Game, onBack: () => void }> = ({ game, onBack }) => {
  const [userId, setUserId] = useState('');
  const [serverId, setServerId] = useState('');
  const [selectedItem, setSelectedItem] = useState<TopUpItem | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null);
  const [loading, setLoading] = useState(false);
  const [aiTip, setAiTip] = useState<string | null>(null);

  useEffect(() => {
    const fetchAiTip = async () => {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `Berikan 1 kalimat tip pembelian yang menarik untuk pengguna yang melakukan top up ${game.name} dalam Bahasa Indonesia. Sebutkan tentang bonus atau nilai terbaik. Singkat saja.`,
        });
        setAiTip(response.text || "Penawaran harga terbaik tersedia sekarang!");
      } catch (e) {
        setAiTip("Pengiriman instan dijamin untuk semua pesanan.");
      }
    };
    fetchAiTip();
  }, [game.name]);

  const handlePurchase = () => {
    if (!userId || !selectedItem || !selectedPayment) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert(`Pesanan berhasil!\nProduk: ${selectedItem.name}\nTotal: ${formatCurrency(selectedItem.price + (selectedPayment?.fee || 0))}`);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-24 pb-20">
      <button onClick={onBack} className="flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors">
        <ArrowRight size={20} className="rotate-180" />
        <span>Kembali ke Toko</span>
      </button>

      <div className="grid lg:grid-cols-[1fr_2fr] gap-10">
        <div className="space-y-8">
          <div className="glass rounded-3xl overflow-hidden border-white/5 p-2">
            <img src={game.image} className="w-full aspect-[16/9] object-cover rounded-2xl" alt={game.name} />
            <div className="p-6">
              <h1 className="text-3xl font-extrabold mb-2">{game.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="flex items-center gap-1 text-sm text-white/50 bg-white/5 px-2 py-1 rounded"><Globe size={14} /> {game.publisher}</span>
                <span className="flex items-center gap-1 text-sm text-green-400 bg-green-400/10 px-2 py-1 rounded"><ShieldCheck size={14} /> Toko Resmi</span>
              </div>
              <div className="space-y-4 text-white/60 text-sm leading-relaxed">
                <p>1. Masukkan ID Pengguna & ID Server Anda.</p>
                <p>2. Pilih nominal yang Anda inginkan.</p>
                <p>3. Pilih metode pembayaran.</p>
                <p>4. Masukkan nomor WhatsApp Anda.</p>
                <p>5. Klik Beli Sekarang & selesaikan pembayaran.</p>
              </div>
            </div>
          </div>
          {aiTip && <div className="bg-indigo-600/10 border border-indigo-500/20 p-4 rounded-2xl flex gap-3 items-start"><MessageSquare className="text-indigo-400 shrink-0 mt-1" size={18} /><p className="text-sm text-indigo-100/80 italic">{aiTip}</p></div>}
        </div>

        <div className="space-y-8">
          <div className="glass rounded-3xl p-8 border-white/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 px-4 py-1 bg-indigo-600 text-[10px] font-bold uppercase tracking-tighter rounded-bl-xl">Langkah 1</div>
             <h3 className="text-xl font-bold mb-6 flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-indigo-400 border border-white/10">1</span>Detail Akun</h3>
             <div className="grid sm:grid-cols-2 gap-4">
               <div>
                 <label className="text-xs font-bold text-white/40 uppercase mb-2 block">ID Pengguna</label>
                 <input type="text" value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="Masukkan ID Pengguna" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:ring-1 focus:ring-indigo-500 transition-all outline-none text-white" />
               </div>
               <div>
                 <label className="text-xs font-bold text-white/40 uppercase mb-2 block">ID Server</label>
                 <input type="text" value={serverId} onChange={(e) => setServerId(e.target.value)} placeholder="Masukkan Server" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:ring-1 focus:ring-indigo-500 transition-all outline-none text-white" />
               </div>
             </div>
          </div>

          <div className="glass rounded-3xl p-8 border-white/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 px-4 py-1 bg-indigo-600 text-[10px] font-bold uppercase tracking-tighter rounded-bl-xl">Langkah 2</div>
             <h3 className="text-xl font-bold mb-6 flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-indigo-400 border border-white/10">2</span>Pilih Nominal</h3>
             <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
               {game.items.map(item => (
                 <div key={item.id} onClick={() => setSelectedItem(item)} className={`p-3 sm:p-4 rounded-2xl border transition-all cursor-pointer relative ${selectedItem?.id === item.id ? 'bg-indigo-500/10 border-indigo-500 ring-1 ring-indigo-500' : 'bg-white/5 border-white/10 hover:border-white/20'}`}>
                   {item.isPopular && <span className="absolute -top-2 -right-1 bg-pink-500 text-[7px] sm:text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase shadow-lg z-10">Populer</span>}
                   <p className="font-bold text-xs sm:text-sm mb-1 line-clamp-1">{item.name}</p>
                   <p className="text-indigo-400 font-bold text-xs sm:text-sm">{formatCurrency(item.price)}</p>
                   {item.bonus && <p className="text-[9px] sm:text-[10px] text-white/40 mt-1">{item.bonus}</p>}
                 </div>
               ))}
             </div>
          </div>

          <div className="glass rounded-3xl p-8 border-white/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 px-4 py-1 bg-indigo-600 text-[10px] font-bold uppercase tracking-tighter rounded-bl-xl">Langkah 3</div>
             <h3 className="text-xl font-bold mb-6 flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-indigo-400 border border-white/10">3</span>Metode Pembayaran</h3>
             <div className="space-y-4">
               {[{ id: 'E-WALLET', label: 'DOMPET DIGITAL' }, { id: 'QRIS', label: 'QRIS' }, { id: 'VA', label: 'VIRTUAL ACCOUNT' }].map(type => (
                 <div key={type.id} className="space-y-3">
                   <h4 className="text-[10px] sm:text-xs font-bold text-white/30 uppercase tracking-widest">{type.label}</h4>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                     {PAYMENT_METHODS.filter(p => p.type === type.id).map(pm => (
                       <div key={pm.id} onClick={() => setSelectedPayment(pm)} className={`flex items-center justify-between p-3 sm:p-4 rounded-2xl border transition-all cursor-pointer ${selectedPayment?.id === pm.id ? 'bg-indigo-500/10 border-indigo-500 ring-1 ring-indigo-500' : 'bg-white/5 border-white/10 hover:border-white/20'}`}>
                         <div className="flex items-center gap-3">
                           <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white/5 rounded-lg p-1 shrink-0"><img src={pm.icon} alt={pm.name} className="w-full h-full object-contain" /></div>
                           <div><p className="text-xs sm:text-sm font-bold">{pm.name}</p><p className="text-[9px] sm:text-[10px] text-white/40">Biaya: {formatCurrency(pm.fee)}</p></div>
                         </div>
                         <div className="text-right"><p className="text-xs sm:text-sm font-bold text-indigo-400">{selectedItem ? formatCurrency(selectedItem.price + pm.fee) : '---'}</p></div>
                       </div>
                     ))}
                   </div>
                 </div>
               ))}
             </div>
          </div>

          <div className="sticky bottom-6 z-40">
            <button disabled={!userId || !selectedItem || !selectedPayment || loading} onClick={handlePurchase} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 sm:py-5 rounded-2xl shadow-2xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-3">
              {loading ? <div className="w-5 h-5 sm:w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : <><ShoppingCart size={18} /><span className="text-sm sm:text-base">Beli Sekarang {selectedItem && selectedPayment ? `- ${formatCurrency(selectedItem.price + selectedPayment.fee)}` : ''}</span></>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer = ({ onHistory }) => {
  return (
    <footer className="bg-black/50 border-t border-white/5 pt-16 sm:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10 sm:gap-12 mb-16 sm:mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center"><Zap className="text-white fill-white" size={20} /></div>
              <span className="text-xl font-bold tracking-tight">NEXUS<span className="text-indigo-400">TOPUP</span></span>
            </div>
            <p className="text-white/40 max-w-sm mb-6 leading-relaxed text-sm">Platform top up game termurah, terpercaya, dan tercepat di Indonesia. Mendukung berbagai macam pembayaran digital.</p>
            <div className="flex gap-4">
              {[1, 2, 3, 4].map(i => <div key={i} className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"></div>)}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm sm:text-base">Layanan</h4>
            <ul className="space-y-4 text-xs sm:text-sm text-white/50">
              <li className="hover:text-white cursor-pointer transition-colors">Top Up Games</li>
              <li className="hover:text-white cursor-pointer transition-colors">Voucher Digital</li>
              <li onClick={onHistory} className="hover:text-white cursor-pointer transition-colors">Riwayat Pesanan</li>
              <li className="hover:text-white cursor-pointer transition-colors">Program Reseller</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm sm:text-base">Dukungan</h4>
            <ul className="space-y-4 text-xs sm:text-sm text-white/50">
              <li className="hover:text-white cursor-pointer transition-colors">Pusat Bantuan</li>
              <li className="hover:text-white cursor-pointer transition-colors">Hubungi Kami</li>
              <li className="hover:text-white cursor-pointer transition-colors">Ketentuan Layanan</li>
              <li className="hover:text-white cursor-pointer transition-colors">Kebijakan Privasi</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-white/5 text-[10px] sm:text-xs text-white/30 font-medium">
          <p className="text-center md:text-left">© 2024 NexusTopup Store. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex gap-4 sm:gap-8"><span>Didukung oleh Nexus Engine</span><span>Transaksi 100% Aman</span></div>
        </div>
      </div>
    </footer>
  );
};

const AIChatSupport = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: 'Halo! Saya Nexus Assistant. Ada yang bisa saya bantu terkait top up game favorit Anda?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `Anda adalah Nexus Assistant, customer service untuk NexusTopup Store.
        Tugas Anda:
        - Membantu customer menjawab pertanyaan seputar top up game.
        - NexusTopup mendukung game: ${GAMES.map(g => g.name).join(', ')}.
        - Metode pembayaran tersedia: ${PAYMENT_METHODS.map(pm => pm.name).join(', ')}.
        - Proses top up biasanya instan setelah pembayaran terkonfirmasi.
        - Jika ditanya soal harga, sebutkan bahwa harga terupdate bisa dilihat langsung di menu game.
        - Gunakan bahasa yang ramah, profesional, dan membantu dalam Bahasa Indonesia.
        - Jawab dengan singkat dan padat.`,
      },
    });

    try {
      const response = await chat.sendMessage({ message: userMessage });
      const botResponse = response.text || "Maaf, saya sedang mengalami kendala teknis. Mohon coba lagi nanti.";
      setMessages(prev => [...prev, { role: 'model', text: botResponse }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { role: 'model', text: 'Maaf, sepertinya ada masalah koneksi. Silakan hubungi admin kami melalui saluran lain.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group relative"
        >
          <Bot className="text-white" size={28} />
          <span className="absolute right-16 bg-white text-black text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Tanya Nexus AI</span>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-[#0b0e14] animate-pulse"></div>
        </button>
      ) : (
        <div className="w-[350px] sm:w-[400px] h-[500px] glass rounded-3xl border border-white/10 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-300">
          <div className="p-4 bg-indigo-600 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Bot className="text-white" size={24} />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Nexus Assistant</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  <p className="text-white/60 text-[10px] font-medium uppercase tracking-wider">Online</p>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar scroll-smooth"
          >
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-indigo-600/30' : 'bg-white/10'}`}>
                    {msg.role === 'user' ? <UserIcon size={16} /> : <Bot size={16} className="text-indigo-400" />}
                  </div>
                  <div className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-white/5 text-white/90 border border-white/5 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex gap-2 max-w-[85%]">
                  <div className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center bg-white/10">
                    <Loader2 size={16} className="text-indigo-400 animate-spin" />
                  </div>
                  <div className="p-3 rounded-2xl bg-white/5 text-white/50 text-[10px] font-medium uppercase tracking-widest italic rounded-tl-none">
                    Nexus sedang mengetik...
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-white/5 bg-white/5">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Tanyakan sesuatu..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white"
              />
              <button 
                onClick={handleSendMessage}
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:scale-95 transition-all rounded-xl flex items-center justify-center shrink-0"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const App = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'history'>('home');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  
  const transactions = useMemo(() => {
    const list = Array.from({ length: 40 }, (_, i) => {
      const game = GAMES[i % GAMES.length];
      const item = game.items[Math.floor(Math.random() * game.items.length)];
      const name = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
      const status = RANDOM_STATUS[Math.floor(Math.random() * RANDOM_STATUS.length)];
      return {
        id: i,
        user: name,
        game: game.name,
        amount: item.name,
        status: status,
      };
    });
    return [...list, ...list];
  }, []);

  const filteredGames = useMemo(() => {
    let result = GAMES;
    if (categoryFilter !== 'Semua') {
      result = result.filter(g => g.category === categoryFilter);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(g => 
        g.name.toLowerCase().includes(query) || 
        g.publisher.toLowerCase().includes(query) ||
        g.category.toLowerCase().includes(query)
      );
    }
    return result;
  }, [categoryFilter, searchQuery]);

  const categories = ['Semua', 'MOBA', 'Battle Royale', 'RPG', 'Shooter', 'Simulation', 'Sports', 'Voucher'];

  const handlePromoClick = (slug: string) => {
    setActiveTab('home');
    const game = GAMES.find(g => g.slug === slug);
    if (game) {
      setSelectedGame(game);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGoHome = () => {
    setActiveTab('home');
    setSelectedGame(null);
    setSearchQuery('');
    setCategoryFilter('Semua');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHistory = () => {
    setActiveTab('history');
    setSelectedGame(null);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Navbar 
        onHome={handleGoHome} 
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onHistory={handleGoHistory}
      />
      
      {activeTab === 'history' ? (
        <HistoryView />
      ) : !selectedGame ? (
        <>
          <Hero onSearch={setSearchQuery} searchQuery={searchQuery} />
          
          {!searchQuery && <PromoSlider onPromoClick={handlePromoClick} />}
          
          <main className="max-w-7xl mx-auto px-4 pb-32">
            <div className="mb-12 glass rounded-2xl p-4 overflow-hidden relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/50">Riwayat Transaksi</h3>
              </div>
              <div className="flex overflow-hidden">
                <div className="animate-marquee-seamless">
                  {transactions.map((tx, index) => (
                    <div key={`${tx.id}-${index}`} className="inline-flex items-center gap-3 text-xs bg-white/5 px-3 py-1.5 rounded-full border border-white/5 mx-3">
                      <span className="font-bold text-indigo-400">{tx.user}</span>
                      <span className="text-white/40">membeli</span>
                      <span className="font-bold text-white whitespace-nowrap">{tx.amount}</span>
                      <span className="text-indigo-200/50 whitespace-nowrap">{tx.game}</span>
                      <span className="text-green-400 text-[10px] font-bold px-1.5 py-0.5 rounded bg-green-400/10 flex items-center gap-1">
                        <ShieldCheck size={10} /> {tx.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-8 sm:mb-10 overflow-x-auto pb-4 gap-3 no-scrollbar">
              <div className="flex items-center gap-2 sm:gap-3">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => { setCategoryFilter(cat); setSearchQuery(''); }}
                    className={`px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold border transition-all whitespace-nowrap ${
                      categoryFilter === cat 
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                      : 'bg-white/5 border-white/10 text-white/50 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {searchQuery && (
              <div className="mb-8 flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-500">
                <p className="text-white/60 text-sm">
                  Menampilkan <span className="text-white font-bold">{filteredGames.length}</span> hasil untuk "<span className="text-indigo-400 font-bold">{searchQuery}</span>"
                </p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-indigo-400 text-sm font-bold flex items-center gap-2 hover:text-indigo-300 transition-colors"
                >
                  <RotateCcw size={16} /> Reset
                </button>
              </div>
            )}

            {filteredGames.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 animate-in fade-in zoom-in-95 duration-500">
                {filteredGames.map(game => (
                  <GameCard 
                    key={game.id} 
                    game={game} 
                    onClick={() => {
                      setSelectedGame(game);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }} 
                  />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center glass rounded-[2rem] border-dashed border-white/10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Search size={64} className="mx-auto text-white/5 mb-6" />
                <h3 className="text-2xl font-bold mb-3">Game tidak ditemukan</h3>
                <p className="text-white/40 max-w-sm mx-auto mb-8 leading-relaxed">Kami tidak dapat menemukan game yang cocok dengan "<span className="text-white font-medium">{searchQuery}</span>". Coba gunakan kata kunci lain.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setCategoryFilter('Semua'); }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-3 rounded-xl transition-all flex items-center gap-2 mx-auto"
                >
                  <RotateCcw size={18} /> Lihat Semua Game
                </button>
              </div>
            )}

            <div className="mt-16 sm:mt-20 glass rounded-[1.5rem] sm:rounded-[2.5rem] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-10">
              <div className="max-w-md text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">Ingin Menjadi Reseller?</h2>
                <p className="text-white/60 mb-8 leading-relaxed text-sm sm:text-base">Bergabunglah dengan program reseller kami dan dapatkan harga spesial. Mulai bisnis game digital Anda sendiri hari ini.</p>
                <button className="bg-white text-black font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl hover:bg-white/90 transition-all text-sm sm:text-base">Gabung Mitra Nexus</button>
              </div>
              <div className="hidden md:flex -space-x-12 opacity-50 select-none">
                {[1, 2, 3].map(i => <div key={i} className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-indigo-600/30 blur-2xl"></div>)}
              </div>
            </div>
          </main>
        </>
      ) : (
        <ProductDetail game={selectedGame} onBack={handleGoHome} />
      )}

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
      <AIChatSupport />
      <Footer onHistory={handleGoHistory} />
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
