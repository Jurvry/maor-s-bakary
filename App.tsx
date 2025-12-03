import React, { useState, useEffect } from 'react';
import { ShoppingBag, Star, Menu as MenuIcon, X, Heart, ChefHat, ArrowRight, Instagram, Facebook, Twitter, Plus, Minus, Trash2, Send, Loader2, Sparkles, Globe } from 'lucide-react';
import { generateBakeryProposal } from './services/geminiService';
import { Product, CartItem, Page, CustomCakeProposal, Language } from './types';

// --- Translations ---
const TRANSLATIONS = {
  en: {
    nav: { home: 'Home', menu: 'Menu', custom: 'Custom Orders', about: 'Our Story' },
    hero: {
      memory: 'In Memory of Maor',
      title: 'Baked with Love, \nServed with Heart',
      subtitle: 'Discover artisan breads, delicate pastries, and custom creations designed just for you. Every bite tells a story of passion and remembrance.',
      cta_menu: 'View Menu',
      cta_custom: 'Custom Order'
    },
    menu: {
      title: 'Our Daily Selection',
      filter_all: 'All Items',
      filter_bread: 'Artisan Breads',
      filter_cake: 'Cakes',
      filter_pastry: 'Pastries',
      filter_seasonal: 'Seasonal',
      add_to_cart: 'Add to Cart'
    },
    custom: {
      badge: 'AI Powered',
      title: 'Design Your Dream Cake',
      subtitle: "Can't find exactly what you need? Describe your occasion, flavors, or theme, and our AI Chef will design a custom creation just for you.",
      placeholder: 'e.g. I need a gluten-free birthday cake for a 5-year-old who loves dinosaurs and chocolate...',
      button_loading: 'Consulting Chef...',
      button_default: 'Create Proposal',
      label_request: 'Describe your request',
      proposal_price: 'Estimated',
      ingredients: 'Key Ingredients',
      chef_notes: "Chef's Notes",
      add_custom: 'Add Custom Order to Cart',
      generated_badge: 'Custom Creation'
    },
    about: {
      title: 'In Memory of Maor',
      p1: "Maor's Bakery was founded on a simple premise: that food has the power to heal, to connect, and to bring joy. Maor, my brother, was a person who found magic in the mundane. He believed that the simple act of breaking bread could turn strangers into family.",
      p2: "Though he left us too soon, his spirit lives on in every loaf of sourdough we bake, in the precise folds of our pastries, and in the warmth of our kitchen.",
      p3: "We built this digital space to extend that warmth to you. Whether you choose from our menu or create something entirely new, know that it is prepared with the same love and attention to detail that Maor would have insisted upon.",
      dedicated: 'Dedicated with Love',
      family: "The Maor's Bakery Family",
      quote: "Good bread is the most fundamentally satisfying of all foods."
    },
    cart: {
      title: 'Your Basket',
      empty: 'Your basket is empty.',
      start: 'Start Shopping',
      subtotal: 'Subtotal',
      disclaimer: 'Shipping and taxes calculated at checkout.',
      checkout: 'Checkout',
      toast: 'Added to basket'
    },
    footer: {
      desc: 'Artisan baking with a soul. \nOpen daily for pickup and delivery.',
      hours_title: 'Hours',
      hours_list: ['Mon - Fri: 7am - 7pm', 'Saturday: 8am - 6pm', 'Sunday: 8am - 3pm'],
      contact: 'Contact',
      rights: "Maor's Bakery. Built with love."
    }
  },
  he: {
    nav: { home: 'בית', menu: 'תפריט', custom: 'הזמנה אישית', about: 'הסיפור שלנו' },
    hero: {
      memory: 'לזכרו של מאור',
      title: 'נאפה באהבה, \nמוגש מהלב',
      subtitle: 'גלו לחמי מחמצת, מאפים עדינים ויצירות אישיות שתוכננו במיוחד עבורכם. כל ביס מספר סיפור של תשוקה וזיכרון.',
      cta_menu: 'צפו בתפריט',
      cta_custom: 'הזמנה אישית'
    },
    menu: {
      title: 'הבחירה היומית שלנו',
      filter_all: 'הכל',
      filter_bread: 'לחמי מחמצת',
      filter_cake: 'עוגות',
      filter_pastry: 'מאפים',
      filter_seasonal: 'עונתי',
      add_to_cart: 'הוסף לסל'
    },
    custom: {
      badge: 'מופעל ע"י AI',
      title: 'עצבו את עוגת החלומות',
      subtitle: 'לא מוצאים בדיוק את מה שאתם מחפשים? תארו את האירוע, הטעמים או הנושא, והשף הווירטואלי שלנו יעצב יצירה מותאמת אישית עבורכם.',
      placeholder: 'לדוגמה: אני צריך עוגת יום הולדת ללא גלוטן לילד בן 5 שאוהב דינוזאורים ושוקולד...',
      button_loading: 'מתייעץ עם השף...',
      button_default: 'צור הצעה',
      label_request: 'תארו את הבקשה שלכם',
      proposal_price: 'משוער',
      ingredients: 'מרכיבים עיקריים',
      chef_notes: 'הערות השף',
      add_custom: 'הוסף הזמנה אישית לסל',
      generated_badge: 'עיצוב אישי'
    },
    about: {
      title: 'לזכרו של מאור',
      p1: 'המאפייה של מאור הוקמה על בסיס הנחה פשוטה: לאוכל יש את הכוח לרפא, לחבר ולהביא שמחה. מאור, אחי, היה אדם שמצא קסם בדברים הפשוטים. הוא האמין שעצם פעולת בצעת הלחם יכולה להפוך זרים למשפחה.',
      p2: 'למרות שעזב אותנו מוקדם מדי, רוחו ממשיכה לחיות בכל כיכר לחם שאנו אופים, בקיפולים המדויקים של המאפים שלנו, ובחום של המטבח שלנו.',
      p3: 'בנינו את המרחב הדיגיטלי הזה כדי להעביר את החום הזה אליכם. בין אם תבחרו מהתפריט שלנו או תיצרו משהו חדש לגמרי, דעו שהוא הוכן באותה אהבה ותשומת לב לפרטים שמאור היה מתעקש עליהם.',
      dedicated: 'מוקדש באהבה',
      family: 'משפחת המאפייה של מאור',
      quote: "לחם טוב הוא המזון המספק ביותר ביסודו."
    },
    cart: {
      title: 'הסל שלך',
      empty: 'הסל שלך ריק.',
      start: 'התחל לקנות',
      subtotal: 'סכום ביניים',
      disclaimer: 'משלוח ומיסים יחושבו בקופה.',
      checkout: 'לתשלום',
      toast: 'נוסף לסל'
    },
    footer: {
      desc: 'אפייה אומנותית עם נשמה. \nפתוח מדי יום לאיסוף ומשלוחים.',
      hours_title: 'שעות פעילות',
      hours_list: ['ב׳ - ו׳: 7:00 - 19:00', 'שבת: 8:00 - 18:00', 'ראשון: 8:00 - 15:00'],
      contact: 'צור קשר',
      rights: "המאפייה של מאור. נבנה באהבה."
    }
  }
};

// --- Mock Data ---
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Classic Rustic Sourdough',
    name_he: 'לחם מחמצת כפרי קלאסי',
    description: '48-hour fermented rustic sourdough with a crispy crust and airy crumb.',
    description_he: 'לחם מחמצת כפרי שהותפח 48 שעות, עם קרום פריך ותוך אוורירי.',
    price: 8,
    category: 'bread',
    image: 'https://images.unsplash.com/photo-1585476644321-b9a3d7092327?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: "Maor's Chocolate Dream",
    name_he: 'חלום השוקולד של מאור',
    description: 'Our signature dark chocolate layer cake with rich ganache and edible gold leaf.',
    description_he: 'עוגת השכבות השוקולדית המפורסמת שלנו עם גנאש עשיר ועלי זהב אכילים.',
    price: 45,
    category: 'cake',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Raspberry Rose Croissant',
    name_he: 'קרואסון פטל וורדים',
    description: 'Buttery, flaky bi-color croissant filled with homemade raspberry rose compote.',
    description_he: 'קרואסון דו-צבעי חמאתי ופריך במילוי קומפוט פטל וורדים ביתי.',
    price: 6,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Pistachio Éclair',
    name_he: 'אקלר פיסטוק',
    description: 'Choux pastry filled with roasted pistachio cream and topped with crushed nuts.',
    description_he: 'פחזנית אקלר במילוי קרם פיסטוק קלוי ובציפוי שברי אגוזים.',
    price: 7,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1612203985729-1075230e6745?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    name: 'Lavender Lemon Tart',
    name_he: 'טארט לימון ולבנדר',
    description: 'Zesty lemon curd infused with garden lavender on a vanilla shortbread crust.',
    description_he: 'קרם לימון חמצמץ בניחוח לבנדר מהגינה על בסיס בצק פריך וניל.',
    price: 28,
    category: 'seasonal',
    image: 'https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    name: 'Vanilla Bean Crown',
    name_he: 'כתר וניל מלכותי',
    description: 'A regal sponge cake with vanilla bean buttercream and fresh summer berries.',
    description_he: 'עוגת ספוג מלכותית עם קרם חמאה וניל ופירות יער טריים.',
    price: 40,
    category: 'cake',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '7',
    name: 'Olive & Rosemary Focaccia',
    name_he: 'פוקצ׳ה זיתים ורוזמרין',
    description: 'Dimpled Italian bread topped with kalamata olives, fresh rosemary and sea salt.',
    description_he: 'לחם איטלקי אוורירי עם זיתי קלמטה, רוזמרין טרי ומלח ים.',
    price: 9,
    category: 'bread',
    image: 'https://images.unsplash.com/photo-1573140247632-f84660f67627?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '8',
    name: 'Seasonal Fruit Danishes',
    name_he: 'דניש פירות העונה',
    description: 'A box of 4 puff pastries topped with the freshest market fruits and glaze.',
    description_he: 'מארז של 4 מאפי בצק עלים עם פירות העונה הטריים ביותר וזיגוג.',
    price: 18,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&q=80&w=800'
  }
];

// --- Components ---

const Navbar: React.FC<{ 
  currentPage: Page, 
  setPage: (p: Page) => void, 
  cartCount: number,
  openCart: () => void,
  language: Language,
  setLanguage: (l: Language) => void
}> = ({ currentPage, setPage, cartCount, openCart, language, setLanguage }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const t = TRANSLATIONS[language].nav;
  const isRtl = language === 'he';

  const navLinks = [
    { page: Page.HOME, label: t.home },
    { page: Page.MENU, label: t.menu },
    { page: Page.CUSTOM, label: t.custom },
    { page: Page.ABOUT, label: t.about },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'he' : 'en');
  };

  return (
    <nav className="sticky top-0 z-50 bg-brand-50/95 backdrop-blur-md border-b border-brand-200 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer group" onClick={() => setPage(Page.HOME)}>
             <div className={`bg-brand-100 p-2 rounded-full ${isRtl ? 'ml-2' : 'mr-2'} group-hover:bg-brand-200 transition-colors`}>
               <ChefHat className="h-6 w-6 text-brand-700" />
             </div>
             <span className="font-serif text-2xl font-bold text-brand-800 tracking-tight">Maor's Bakery</span>
          </div>

          {/* Desktop Nav */}
          <div className={`hidden md:flex items-center ${isRtl ? 'space-x-reverse space-x-8' : 'space-x-8'}`}>
            {navLinks.map((link) => (
              <button
                key={link.page} // Use page enum as key to avoid issues when label changes
                onClick={() => setPage(link.page)}
                className={`font-medium text-sm tracking-wide uppercase transition-all duration-200 ${
                  currentPage === link.page 
                    ? 'text-brand-800 border-b-2 border-brand-500 pb-1' 
                    : 'text-brand-600 hover:text-brand-800 hover:pb-1'
                }`}
              >
                {link.label}
              </button>
            ))}
            
            <div className={`flex items-center ${isRtl ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
              <button
                onClick={toggleLanguage}
                className="p-2 text-brand-600 hover:text-brand-800 transition-colors hover:bg-white/50 rounded-full flex items-center gap-1"
                title="Switch Language"
              >
                <Globe className="h-5 w-5" />
                <span className="text-xs font-bold uppercase">{language}</span>
              </button>

              <button 
                onClick={openCart}
                className="relative p-2 text-brand-600 hover:text-brand-800 transition-colors bg-white/50 rounded-full hover:bg-white"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform bg-accent-500 rounded-full shadow-sm">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden gap-4">
             <button
              onClick={toggleLanguage}
              className="p-1 text-brand-600 hover:text-brand-800 transition-colors flex items-center gap-1"
            >
               <Globe className="h-5 w-5" />
               <span className="text-xs font-bold uppercase">{language}</span>
            </button>
             <button 
              onClick={openCart}
              className={`relative p-2 text-brand-600`}
            >
              <ShoppingBag className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-accent-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="text-brand-600 hover:text-brand-800 focus:outline-none"
            >
              {isMobileOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileOpen && (
        <div className="md:hidden bg-brand-50 border-t border-brand-200 shadow-lg animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => {
                  setPage(link.page);
                  setIsMobileOpen(false);
                }}
                className={`block w-full text-start px-3 py-2 rounded-md text-base font-medium ${
                   currentPage === link.page 
                    ? 'bg-brand-100 text-brand-900' 
                    : 'text-brand-600 hover:bg-brand-100 hover:text-brand-800'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const HeroSection: React.FC<{ setPage: (p: Page) => void, language: Language }> = ({ setPage, language }) => {
  const t = TRANSLATIONS[language].hero;
  const isRtl = language === 'he';
  
  return (
    <div className="relative bg-brand-900 text-white overflow-hidden h-[80vh] flex items-center">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1920" 
          alt="Artisan Bread" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/50 to-transparent" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
        <span className="inline-block px-4 py-1 mb-4 text-xs font-bold tracking-widest uppercase text-accent-500 bg-brand-900/80 backdrop-blur-sm rounded-full border border-accent-500/30">
          {t.memory}
        </span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-6 whitespace-pre-line">
          {t.title}
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-brand-100 font-light mb-10">
          {t.subtitle}
        </p>
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => setPage(Page.MENU)}
            className="px-8 py-3 bg-accent-500 hover:bg-accent-600 text-white font-medium rounded-full transition-all shadow-lg hover:shadow-accent-500/30 flex items-center group"
          >
             {t.cta_menu} 
             <ArrowRight className={`w-4 h-4 ${isRtl ? 'mr-2 rotate-180' : 'ml-2'}`} />
          </button>
          <button 
            onClick={() => setPage(Page.CUSTOM)}
            className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 font-medium rounded-full transition-all flex items-center"
          >
            {t.cta_custom}
          </button>
        </div>
      </div>
    </div>
  );
};

const MenuSection: React.FC<{ addToCart: (item: Product) => void, language: Language }> = ({ addToCart, language }) => {
  const [filter, setFilter] = useState<'all' | 'cake' | 'pastry' | 'bread' | 'seasonal'>('all');
  const t = TRANSLATIONS[language].menu;

  const filteredProducts = filter === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  const categories = [
    { id: 'all', label: t.filter_all },
    { id: 'bread', label: t.filter_bread },
    { id: 'cake', label: t.filter_cake },
    { id: 'pastry', label: t.filter_pastry },
    { id: 'seasonal', label: t.filter_seasonal },
  ];

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-serif font-bold text-brand-900 mb-4">{t.title}</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat.id 
                  ? 'bg-brand-600 text-white shadow-md' 
                  : 'bg-white text-brand-600 hover:bg-brand-100 border border-brand-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-100">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={product.image} 
                alt={language === 'he' ? (product.name_he || product.name) : product.name} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className={`absolute top-4 ${language === 'he' ? 'left-4' : 'right-4'} bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-brand-800 shadow-sm`}>
                ${product.price}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-serif font-semibold text-brand-900 mb-2">
                {language === 'he' ? (product.name_he || product.name) : product.name}
              </h3>
              <p className="text-brand-600 text-sm mb-6 line-clamp-2">
                {language === 'he' ? (product.description_he || product.description) : product.description}
              </p>
              <button 
                onClick={() => addToCart(product)}
                className="w-full py-3 bg-brand-50 hover:bg-brand-100 text-brand-800 font-medium rounded-xl transition-colors flex items-center justify-center border border-brand-200"
              >
                <Plus className={`h-4 w-4 ${language === 'he' ? 'ml-2' : 'mr-2'}`} /> {t.add_to_cart}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const CustomOrderSection: React.FC<{ addToCart: (item: Product) => void, language: Language }> = ({ addToCart, language }) => {
  const [request, setRequest] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [proposal, setProposal] = useState<CustomCakeProposal | null>(null);
  const t = TRANSLATIONS[language].custom;

  const handleConsultation = async () => {
    if (!request.trim()) return;
    setIsLoading(true);
    setProposal(null);
    try {
      const result = await generateBakeryProposal(request, language);
      setProposal(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddProposal = () => {
    if (!proposal) return;
    const customProduct: Product = {
      id: `custom-${Date.now()}`,
      name: proposal.title,
      description: proposal.description,
      price: proposal.estimatedPrice,
      category: 'cake',
      image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&q=80&w=800' 
    };
    addToCart(customProduct);
  };

  return (
    <div className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-brand-100 rounded-full mb-4 gap-2">
          <Sparkles className="h-6 w-6 text-accent-500" />
          <span className="text-accent-600 font-bold text-sm uppercase tracking-wider">{t.badge}</span>
        </div>
        <h2 className="text-3xl font-serif font-bold text-brand-900 mb-4">{t.title}</h2>
        <p className="text-brand-600 max-w-xl mx-auto">
          {t.subtitle}
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-brand-100 overflow-hidden">
        <div className="p-8">
          <label className="block text-sm font-medium text-brand-700 mb-2">{t.label_request}</label>
          <textarea
            value={request}
            onChange={(e) => setRequest(e.target.value)}
            placeholder={t.placeholder}
            className="w-full h-32 p-4 rounded-xl border-brand-200 bg-brand-50 focus:border-brand-500 focus:ring-brand-500 text-brand-900 placeholder-brand-400 resize-none transition-all"
          />
          <button 
            onClick={handleConsultation}
            disabled={isLoading || !request}
            className="mt-4 w-full py-3 bg-brand-800 hover:bg-brand-900 disabled:bg-brand-300 text-white font-medium rounded-xl transition-all flex items-center justify-center"
          >
            {isLoading ? <Loader2 className={`h-5 w-5 animate-spin ${language === 'he' ? 'ml-2' : 'mr-2'}`} /> : <ChefHat className={`h-5 w-5 ${language === 'he' ? 'ml-2' : 'mr-2'}`} />}
            {isLoading ? t.button_loading : t.button_default}
          </button>
        </div>

        {proposal && (
          <div className="bg-brand-50 p-8 border-t border-brand-100 animate-fade-in">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-serif font-bold text-brand-900">{proposal.title}</h3>
              <div className="bg-white px-3 py-1 rounded-full text-brand-800 font-bold border border-brand-200">
                ${proposal.estimatedPrice} <span className="text-xs font-normal text-brand-500 ml-1">{t.proposal_price}</span>
              </div>
            </div>
            
            <p className="text-brand-700 italic mb-6">"{proposal.description}"</p>
            
            <div className="mb-6">
              <h4 className="text-sm font-bold text-brand-900 uppercase tracking-wide mb-2">{t.ingredients}</h4>
              <div className="flex flex-wrap gap-2">
                {proposal.ingredients.map((ing, i) => (
                  <span key={i} className="px-2 py-1 bg-white border border-brand-200 rounded-md text-xs text-brand-600">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-brand-200 mb-6">
              <h4 className="text-sm font-bold text-brand-900 uppercase tracking-wide mb-1">{t.chef_notes}</h4>
              <p className="text-sm text-brand-600">{proposal.reasoning}</p>
            </div>

            <button 
              onClick={handleAddProposal}
              className="w-full py-3 bg-accent-500 hover:bg-accent-600 text-white font-medium rounded-xl transition-colors shadow-md hover:shadow-lg"
            >
              {t.add_custom}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const AboutSection: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language].about;
  return (
    <div className="py-20 bg-brand-100 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex items-center gap-16">
          <div className="lg:w-1/2 mb-10 lg:mb-0">
            <div className="relative">
               <div className="absolute -inset-4 bg-brand-300/50 rounded-full blur-xl transform rotate-3"></div>
               <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&q=80&w=800" 
                alt="Hands kneading dough" 
                className="relative rounded-2xl shadow-2xl transform -rotate-2"
              />
               <div className={`absolute -bottom-6 ${language === 'he' ? '-left-6' : '-right-6'} bg-white p-6 rounded-xl shadow-lg max-w-xs transform rotate-2`}>
                 <p className="font-serif italic text-brand-800 text-lg">"{t.quote}"</p>
               </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-serif font-bold text-brand-900 mb-6">{t.title}</h2>
            <div className="space-y-4 text-lg text-brand-700 leading-relaxed">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
              <div className="pt-6">
                <span className="font-serif text-2xl text-accent-500 font-bold block mb-1">{t.dedicated}</span>
                <span className="text-brand-500 uppercase tracking-widest text-sm">{t.family}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language].footer;
  const isRtl = language === 'he';

  return (
    <footer className="bg-brand-900 text-brand-200 py-12 border-t border-brand-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center mb-4">
             <ChefHat className={`h-6 w-6 text-brand-400 ${isRtl ? 'ml-2' : 'mr-2'}`} />
             <span className="font-serif text-xl font-bold text-brand-100">Maor's Bakery</span>
          </div>
          <p className="text-brand-400 mb-6 whitespace-pre-line">
            {t.desc}
          </p>
          <div className="flex space-x-4">
            <Instagram className="h-5 w-5 hover:text-white cursor-pointer transition-colors" />
            <Facebook className="h-5 w-5 hover:text-white cursor-pointer transition-colors" />
            <Twitter className="h-5 w-5 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
        <div>
          <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4">{t.hours_title}</h3>
          <ul className="space-y-2">
            {t.hours_list.map((h, i) => <li key={i}>{h}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4">{t.contact}</h3>
          <ul className="space-y-2">
            <li>123 Baker Street</li>
            <li>Tel: (555) 123-4567</li>
            <li>hello@maorsbakery.com</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-brand-800 text-center text-sm text-brand-500">
        &copy; {new Date().getFullYear()} {t.rights}
      </div>
    </footer>
  );
};

const CartDrawer: React.FC<{ 
  isOpen: boolean, 
  onClose: () => void, 
  cart: CartItem[], 
  updateQuantity: (id: string, delta: number) => void,
  removeFromCart: (id: string) => void,
  language: Language
}> = ({ isOpen, onClose, cart, updateQuantity, removeFromCart, language }) => {
  const t = TRANSLATIONS[language].cart;
  const isRtl = language === 'he';
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      <div className={`absolute inset-y-0 ${isRtl ? 'left-0' : 'right-0'} max-w-full flex`}>
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full animate-fade-in">
          <div className="flex items-center justify-between px-6 py-4 border-b border-brand-100 bg-brand-50">
            <h2 className="text-lg font-serif font-bold text-brand-900 flex items-center">
              <ShoppingBag className={`h-5 w-5 text-brand-600 ${isRtl ? 'ml-2' : 'mr-2'}`} /> {t.title}
            </h2>
            <button onClick={onClose} className="text-brand-500 hover:text-brand-800">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-brand-400 space-y-4">
                <ShoppingBag className="h-16 w-16 opacity-20" />
                <p>{t.empty}</p>
                <button onClick={onClose} className="text-accent-500 font-medium hover:underline">{t.start}</button>
              </div>
            ) : (
              <ul className="space-y-6">
                {cart.map((item) => (
                  <li key={item.id} className="flex py-2">
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-brand-200">
                      <img
                        src={item.image}
                        alt={language === 'he' ? (item.name_he || item.name) : item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className={`flex flex-1 flex-col ${isRtl ? 'mr-4' : 'ml-4'}`}>
                      <div>
                        <div className="flex justify-between text-base font-medium text-brand-900">
                          <h3 className="line-clamp-1">{language === 'he' ? (item.name_he || item.name) : item.name}</h3>
                          <p className={`${isRtl ? 'mr-4' : 'ml-4'}`}>${item.price * item.quantity}</p>
                        </div>
                        <p className="mt-1 text-sm text-brand-500 line-clamp-1">{item.category}</p>
                      </div>
                      <div className="flex flex-1 items-end justify-between text-sm">
                        <div className="flex items-center border border-brand-200 rounded-md">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 px-2 hover:bg-brand-50 text-brand-600 disabled:opacity-50"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 text-brand-900 font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 px-2 hover:bg-brand-50 text-brand-600"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="font-medium text-red-400 hover:text-red-600 flex items-center transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-brand-100 px-6 py-6 bg-brand-50">
              <div className="flex justify-between text-base font-medium text-brand-900 mb-4">
                <p>{t.subtotal}</p>
                <p>${total.toFixed(2)}</p>
              </div>
              <p className="mt-0.5 text-sm text-brand-500 mb-6">{t.disclaimer}</p>
              <button
                className="w-full flex items-center justify-center rounded-xl border border-transparent bg-brand-800 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-brand-900 transition-colors"
              >
                {t.checkout}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [language, setLanguage] = useState<Language>('en');

  // Handle RTL layout direction
  useEffect(() => {
    document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    // Show toast
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className={`min-h-screen bg-brand-50 flex flex-col font-sans text-brand-900 selection:bg-brand-200 ${language === 'he' ? 'rtl' : 'ltr'}`}>
      <Navbar 
        currentPage={currentPage} 
        setPage={setCurrentPage} 
        cartCount={cartCount}
        openCart={() => setIsCartOpen(true)}
        language={language}
        setLanguage={setLanguage}
      />

      <main className="flex-grow">
        {currentPage === Page.HOME && (
          <>
            <HeroSection setPage={setCurrentPage} language={language} />
            <MenuSection addToCart={addToCart} language={language} />
            <AboutSection language={language} />
          </>
        )}
        {currentPage === Page.MENU && <MenuSection addToCart={addToCart} language={language} />}
        {currentPage === Page.CUSTOM && <CustomOrderSection addToCart={addToCart} language={language} />}
        {currentPage === Page.ABOUT && <AboutSection language={language} />}
      </main>

      <Footer language={language} />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        language={language}
      />

      {/* Toast Notification */}
      <div className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-brand-900 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 transition-all duration-300 z-50 ${showToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}>
        <div className="bg-green-500 rounded-full p-1">
          <Plus className="h-3 w-3 text-white" />
        </div>
        <span className="font-medium text-sm">{TRANSLATIONS[language].cart.toast}</span>
      </div>
    </div>
  );
}