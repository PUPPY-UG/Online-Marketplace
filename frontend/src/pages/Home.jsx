import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  ShieldCheck, 
  MapPin, 
  Coins, 
  Clock, 
  ArrowRight,
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import heroBg from '../assets/hero-bg.jpg';

export default function Home({ onToast }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredItems, setFeaturedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, isSeller } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadFeatured() {
      try {
        setLoading(true);
        const res = await api.getFeaturedItems();
        if (res.success && res.items) {
          setFeaturedItems(res.items);
        }
      } catch (e) {
        console.error('Failed to load featured items:', e);
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col justify-start py-8 sm:py-12 overflow-hidden bg-navy-950 text-white">
      
      {/* Background Image Layer - Scaled and positioned so BOTH 'merry' and 'christmas' are 100% unobstructed */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src={heroBg} 
          alt="UniTrade Festive Campus Background" 
          className="w-full h-full object-cover object-[center_45%] filter brightness-95 contrast-105"
        />
        {/* Balanced Dark Vignette Overlay preserving visual identity & providing text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/20 to-navy-950/80"></div>
        {/* Subtle center highlight */}
        <div className="absolute inset-0 bg-radial from-transparent via-transparent to-navy-950/60 pointer-events-none"></div>
      </div>

      {/* Hero Content Section */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          
          {/* UCU Identification Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900/85 border border-white/20 text-xs text-slate-100 mb-4 backdrop-blur-md shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-semibold tracking-wide">Uganda Christian University (UCU) Official Student Marketplace</span>
          </div>

          {/* Main Hero Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight max-w-4xl mx-auto leading-tight sm:leading-tight drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)]">
            Buy Smart. Sell Easy. <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-orange-400">
              Trade Within Your Campus.
            </span>
          </h1>

          {/* Supporting Welcome Description */}
          <p className="mt-3 text-sm sm:text-base text-slate-100 max-w-xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            Welcome to UniTrade, your trusted campus marketplace. Discover affordable textbooks, electronics, clothing and other student essentials or sell items you no longer need.
          </p>

          {/* Prominent Search Bar */}
          <div className="mt-4 sm:mt-5 max-w-xl mx-auto">
            <form onSubmit={handleHeroSearch} className="relative flex items-center shadow-2xl rounded-2xl bg-white/95 backdrop-blur-md p-2 border border-white/40">
              <Search className="w-5 h-5 text-slate-400 ml-3 flex-shrink-0" />
              <input
                type="text"
                placeholder="What are you looking for today? (e.g. Calculus, HP Laptop, Blazer...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 text-slate-800 text-sm focus:outline-none placeholder-slate-400 font-medium bg-transparent"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-brand-blue hover:bg-blue-600 text-white font-bold text-sm rounded-xl transition-colors shadow-md flex items-center space-x-1.5 flex-shrink-0"
              >
                <span>Search</span>
              </button>
            </form>
          </div>

          {/* Four Feature Cards */}
          <div 
            className="mt-6 sm:mt-12 md:mt-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left"
          >
            
            {/* Card 1: Zero Scams */}
            <div className="bg-slate-900/70 border border-white/15 rounded-2xl p-4 backdrop-blur-md shadow-xl hover:border-brand-orange/60 transition-all hover:bg-slate-900/85">
              <div className="flex items-center space-x-2 text-brand-orange mb-1.5">
                <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider">Zero Scams</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                Verified student listings replacing chaotic WhatsApp groups.
              </p>
            </div>

            {/* Card 2: Campus Pickup */}
            <div className="bg-slate-900/70 border border-white/15 rounded-2xl p-4 backdrop-blur-md shadow-xl hover:border-blue-400/60 transition-all hover:bg-slate-900/85">
              <div className="flex items-center space-x-2 text-blue-400 mb-1.5">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider">Campus Pickup</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                Meet at Hamu Mukasa Library or Guild Canteen easily.
              </p>
            </div>

            {/* Card 3: UGX Student Deals */}
            <div className="bg-slate-900/70 border border-white/15 rounded-2xl p-4 backdrop-blur-md shadow-xl hover:border-emerald-400/60 transition-all hover:bg-slate-900/85">
              <div className="flex items-center space-x-2 text-emerald-400 mb-1.5">
                <Coins className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider">UGX Student Deals</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                Unbeatable prices on used textbooks and hostel items.
              </p>
            </div>

            {/* Card 4: Instant Trade */}
            <div className="bg-slate-900/70 border border-white/15 rounded-2xl p-4 backdrop-blur-md shadow-xl hover:border-purple-400/60 transition-all hover:bg-slate-900/85">
              <div className="flex items-center space-x-2 text-purple-400 mb-1.5">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider">Instant Trade</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                Fast handover between lectures right on campus.
              </p>
            </div>

          </div>

          {/* Quick Action Navigation Shortcuts */}
          <div className="mt-8 flex flex-wrap justify-center items-center gap-3 pb-8">
            <Link
              to="/products"
              className="px-6 py-2.5 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-orange-500/25 flex items-center space-x-2"
            >
              <span>Browse All Items</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={isAuthenticated ? (isSeller ? "/seller/products" : "/seller/dashboard") : "/login"}
              className="px-6 py-2.5 rounded-xl bg-slate-900/85 hover:bg-slate-800 text-slate-100 border border-white/20 font-bold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center space-x-2 backdrop-blur-md"
            >
              <ShoppingBag className="w-4 h-4 text-brand-orange" />
              <span>Sell an Item</span>
            </Link>
          </div>

        </div>
      </section>

      {/* Live Campus Listings Section - Visible to every user on every mobile & desktop device */}
      <section className="relative z-10 bg-slate-50 text-slate-900 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Featured Campus Items</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Fresh Listings from UCU Students
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Real second-hand items available for handover right on campus
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold transition-colors shadow-sm"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Responsive Mobile/Desktop Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredItems.map((item) => (
              <ProductCard key={item.id} item={item} onToast={onToast} />
            ))}
          </div>

          {featuredItems.length === 0 && !loading && (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
              <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-600">No products found yet.</p>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
