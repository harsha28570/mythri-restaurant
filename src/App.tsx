import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Star, Clock, MapPin, Phone, Menu, X, ArrowRight, Heart, Sparkles } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('veg');
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = {
    veg: [
      { name: "Paneer Lababdar", price: "₹280", desc: "Cottage cheese in rich tomato cashew gravy", popular: true },
      { name: "Dal Makhani", price: "₹220", desc: "Black lentils slow-cooked overnight", popular: true },
      { name: "Veg Biryani Hyderabadi", price: "₹260", desc: "Aromatic basmati with seasonal vegetables", popular: false },
      { name: "Malai Kofta", price: "₹270", desc: "Soft dumplings in creamy cashew sauce", popular: false },
      { name: "Mushroom Masala", price: "₹250", desc: "Button mushrooms in spicy onion gravy", popular: false },
      { name: "Gobi Manchurian", price: "₹200", desc: "Crispy cauliflower in Indo-Chinese sauce", popular: true },
    ],
    nonveg: [
      { name: "Chicken Dum Biryani", price: "₹340", desc: "Legendary Hyderabadi style, serves 1", popular: true },
      { name: "Butter Chicken", price: "₹320", desc: "Tandoori chicken in makhani gravy", popular: true },
      { name: "Mutton Rogan Josh", price: "₹380", desc: "Kashmiri style tender lamb curry", popular: false },
      { name: "Fish Curry Chepala", price: "₹300", desc: "Andhra style spicy fish curry", popular: true },
      { name: "Chicken 65", price: "₹260", desc: "Spicy deep-fried chicken, house special", popular: false },
      { name: "Prawns Fry", price: "₹360", desc: "Coastal style tiger prawns", popular: false },
    ],
    tandoor: [
      { name: "Tandoori Chicken Full", price: "₹380", desc: "Marinated overnight, charcoal grilled", popular: true },
      { name: "Paneer Tikka", price: "₹260", desc: "Cottage cheese with bell peppers", popular: true },
      { name: "Chicken Tikka", price: "₹300", desc: "Boneless chicken, mint chutney", popular: false },
      { name: "Naan Basket", price: "₹180", desc: "Assorted 4 naans - butter, garlic, cheese", popular: false },
      { name: "Tandoori Roti", price: "₹35", desc: "Whole wheat, clay oven baked", popular: false },
      { name: "Laccha Paratha", price: "₹50", desc: "Flaky layered bread", popular: true },
    ]
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#1a1a1a] overflow-x-hidden" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');
        
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        .serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        
        .sans {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        }
        
        ::selection {
          background: #B8954A;
          color: white;
        }
      `}</style>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          isScrolled 
            ? 'bg-[#FAF7F0]/95 backdrop-blur-xl border-b border-[#B8954A]/10 py-4' 
            : 'bg-transparent py-7'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left Links - Desktop */}
            <div className="hidden lg:flex items-center gap-10">
              <a href="#story" className="text-[13px] tracking-[0.18em] uppercase font-medium text-[#2D4A3E]/80 hover:text-[#B8954A] transition-colors">Our Story</a>
              <a href="#menu" className="text-[13px] tracking-[0.18em] uppercase font-medium text-[#2D4A3E]/80 hover:text-[#B8954A] transition-colors">Menu</a>
            </div>

            {/* Center Logo */}
            <div className="absolute left-1/2 -translate-x-1/2">
              <div className="text-center">
                <h1 className="serif text-[28px] lg:text-[32px] leading-none tracking-[0.02em] text-[#2D4A3E]" style={{ fontWeight: 600 }}>
                  Mythri
                </h1>
                <p className="text-[9px] tracking-[0.3em] uppercase text-[#B8954A] font-medium mt-[2px]">Family Restaurant</p>
              </div>
            </div>

            {/* Right Links - Desktop */}
            <div className="hidden lg:flex items-center gap-10">
              <a href="#gallery" className="text-[13px] tracking-[0.18em] uppercase font-medium text-[#2D4A3E]/80 hover:text-[#B8954A] transition-colors">Gallery</a>
              <a href="#visit" className="text-[13px] tracking-[0.18em] uppercase font-medium text-[#2D4A3E]/80 hover:text-[#B8954A] transition-colors">Visit</a>
              <button className="ml-2 bg-[#B8954A] text-white px-7 py-[11px] rounded-full text-[13px] tracking-[0.12em] uppercase font-medium hover:bg-[#a3823f] transition-all duration-300 hover:shadow-lg hover:shadow-[#B8954A]/20 hover:-translate-y-[1px]">
                Reserve Table
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden ml-auto p-2 -mr-2 text-[#2D4A3E]"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#FAF7F0] border-t border-[#B8954A]/10 mt-4"
            >
              <div className="px-6 py-6 flex flex-col gap-5">
                <a href="#story" className="text-[14px] tracking-wider uppercase font-medium">Our Story</a>
                <a href="#menu" className="text-[14px] tracking-wider uppercase font-medium">Menu</a>
                <a href="#gallery" className="text-[14px] tracking-wider uppercase font-medium">Gallery</a>
                <a href="#visit" className="text-[14px] tracking-wider uppercase font-medium">Visit</a>
                <button className="bg-[#B8954A] text-white px-6 py-3 rounded-full text-[13px] tracking-wider uppercase font-medium mt-2">
                  Reserve Table
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[100vh] flex items-center pt-24 lg:pt-0">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 pt-8 lg:pt-0"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="inline-flex items-center gap-3 mb-8"
              >
                <div className="w-12 h-[1px] bg-[#B8954A]" />
                <span className="text-[11px] tracking-[0.25em] uppercase text-[#B8954A] font-medium">Est. 2010 · Sathupally · Family Heritage</span>
              </motion.div>

              <h1 className="serif text-[56px] sm:text-[68px] lg:text-[84px] xl:text-[96px] leading-[0.85] tracking-[-0.02em] text-[#2D4A3E] mb-8" style={{ fontWeight: 500 }}>
                A Heritage
                <br />
                <span className="italic" style={{ fontWeight: 400 }}>Of Flavors,</span>
                <br />
                A Family
                <br />
                Tradition.
              </h1>

              <p className="text-[17px] lg:text-[18px] leading-[1.8] text-[#2D4A3E]/70 max-w-[480px] mb-10 font-light">
                Authentic Indian cuisine crafted with love, served with warmth, and shared with family for over a decade in Sathupally.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button className="group relative bg-[#B8954A] text-white px-9 py-4 rounded-full overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-[#B8954A]/25">
                  <span className="relative z-10 flex items-center justify-center gap-2 text-[14px] tracking-[0.08em] font-medium">
                    Reserve Your Table
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-[#2D4A3E] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </button>
                
                <button className="group px-9 py-4 rounded-full border border-[#B8954A]/30 hover:border-[#B8954A] transition-all duration-300">
                  <span className="flex items-center justify-center gap-2 text-[14px] tracking-[0.08em] font-medium text-[#2D4A3E]">
                    Explore Menu
                    <span className="w-5 h-5 rounded-full border border-[#B8954A]/40 flex items-center justify-center group-hover:border-[#B8954A] transition-colors">
                      <span className="w-1 h-1 bg-[#B8954A] rounded-full" />
                    </span>
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex -space-x-2">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className="w-9 h-9 rounded-full border-2 border-[#FAF7F0] bg-[#2D4A3E]/10 flex items-center justify-center backdrop-blur">
                      <Star size={14} className="text-[#B8954A] fill-[#B8954A]" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[22px] serif text-[#2D4A3E]" style={{ fontWeight: 600 }}>4.9</span>
                    <div className="flex gap-[2px]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} className="text-[#B8954A] fill-[#B8954A]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[12px] text-[#2D4A3E]/60 -mt-1">264 Reviews · Family Favorite Since 2010</p>
                </div>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              style={{ y: heroY, opacity: heroOpacity }}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:h-[65vh] min-h-[400px]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[24px] lg:rounded-[32px]">
                <img 
                  src="/images/hero-thali.jpg" 
                  alt="Mythri Family Restaurant Signature Thali"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D4A3E]/20 via-transparent to-transparent" />
                
                {/* Floating Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="absolute bottom-6 left-6 right-6 lg:bottom-8 lg:left-8 lg:right-auto"
                >
                  <div className="bg-[#FAF7F0]/95 backdrop-blur-xl rounded-2xl p-5 lg:p-6 shadow-2xl border border-white/50 max-w-[340px]">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#B8954A]/10 flex items-center justify-center flex-shrink-0">
                        <Sparkles size={20} className="text-[#B8954A]" />
                      </div>
                      <div>
                        <p className="text-[11px] tracking-[0.2em] uppercase text-[#B8954A] font-semibold mb-1">Today's Special</p>
                        <h4 className="serif text-[20px] leading-tight text-[#2D4A3E] mb-1" style={{ fontWeight: 600 }}>Hyderabadi Dum Biryani</h4>
                        <p className="text-[13px] text-[#2D4A3E]/60 leading-snug">Slow-cooked with 21 aromatic spices, served with mirchi ka salan</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-8 -right-8 w-32 h-32 border border-[#B8954A]/20 rounded-full hidden lg:block" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 border border-[#B8954A]/15 rounded-full hidden lg:block" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-[#B8954A]/15 bg-[#F5F1E8]/50 backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-[#B8954A]/10">
            {[
              { label: "Per Person", value: "₹200-400", sub: "Honest Pricing" },
              { label: "Happy Reviews", value: "264+", sub: "Google & Zomato" },
              { label: "Google Rating", value: "4.9★", sub: "Consistently Loved" },
              { label: "Family Heritage", value: "10+ Years", sub: "Since 2010" },
              { label: "Open Late", value: "11 PM", sub: "Daily Service" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group py-8 lg:py-10 px-6 text-center hover:bg-white/50 transition-colors duration-500"
              >
                <div className="serif text-[32px] lg:text-[36px] text-[#2D4A3E] mb-1 group-hover:text-[#B8954A] transition-colors" style={{ fontWeight: 500 }}>
                  {stat.value}
                </div>
                <div className="text-[11px] tracking-[0.18em] uppercase text-[#B8954A] font-medium mb-1">{stat.label}</div>
                <div className="text-[12px] text-[#2D4A3E]/50">{stat.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Story */}
      <section id="story" className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                <img src="/images/heritage-interior.jpg" alt="Mythri Restaurant Interior" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D4A3E]/30 to-transparent" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-[#FAF7F0] p-8 rounded-2xl shadow-xl border border-[#B8954A]/10 hidden lg:block">
                <div className="flex items-center gap-3">
                  <Heart size={20} className="text-[#8B2635] fill-[#8B2635]/20" />
                  <div>
                    <div className="serif text-[28px] leading-none text-[#2D4A3E]" style={{ fontWeight: 600 }}>15,000+</div>
                    <div className="text-[11px] tracking-wider uppercase text-[#2D4A3E]/60 mt-1">Families Served</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-12 h-[1px] bg-[#B8954A]" />
                <span className="text-[11px] tracking-[0.25em] uppercase text-[#B8954A] font-medium">Our Heritage</span>
              </div>
              
              <h2 className="serif text-[44px] lg:text-[56px] leading-[1.1] tracking-[-0.01em] text-[#2D4A3E] mb-8" style={{ fontWeight: 500 }}>
                Where Every Meal
                <br />
                <span className="italic">Feels Like Home</span>
              </h2>

              <div className="space-y-6 text-[16px] leading-[1.9] text-[#2D4A3E]/75 font-light">
                <p>
                  Mythri Family Restaurant has been the heart of Sathupally's dining scene since 2010. What started as a small family kitchen serving authentic Telugu and Hyderabadi flavors has grown into a beloved institution where generations gather.
                </p>
                <p>
                  Our name 'Mythri' means friendship in Sanskrit, and that's exactly what we serve alongside our food—warmth, connection, and the feeling of being welcomed into our family. Every recipe is a heirloom, passed down and perfected over years.
                </p>
                <p>
                  From our signature dum biryani slow-cooked in sealed handis to our butter-soft naans fresh from the tandoor, we use only the finest ingredients, traditional techniques, and most importantly, cook with the same love as we would for our own family.
                </p>
              </div>

              <div className="flex items-center gap-8 mt-10 pt-8 border-t border-[#B8954A]/15">
                <div>
                  <div className="serif text-[24px] text-[#2D4A3E] mb-1" style={{ fontWeight: 600 }}>Veg & Non-Veg</div>
                  <div className="text-[13px] text-[#2D4A3E]/60">Separate kitchens, same love</div>
                </div>
                <div className="w-[1px] h-12 bg-[#B8954A]/20" />
                <div>
                  <div className="serif text-[24px] text-[#2D4A3E] mb-1" style={{ fontWeight: 600 }}>Family Owned</div>
                  <div className="text-[13px] text-[#2D4A3E]/60">Three generations</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section id="menu" className="py-24 lg:py-32 bg-[#F5F1E8]/70">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="max-w-[720px] mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-[1px] bg-[#B8954A]" />
              <span className="text-[11px] tracking-[0.25em] uppercase text-[#B8954A] font-medium">Signature Menu</span>
              <div className="w-12 h-[1px] bg-[#B8954A]" />
            </div>
            <h2 className="serif text-[44px] lg:text-[56px] leading-[1.1] text-[#2D4A3E] mb-6" style={{ fontWeight: 500 }}>
              Crafted With Heritage,
              <br />
              <span className="italic">Served With Pride</span>
            </h2>
            <p className="text-[16px] leading-[1.8] text-[#2D4A3E]/70 font-light">
              Explore our carefully curated selection of vegetarian and non-vegetarian specialties, each dish telling a story of tradition and flavor.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex p-1 bg-white/70 backdrop-blur rounded-full border border-[#B8954A]/15">
              {[
                { id: 'veg', label: 'Vegetarian', icon: '🌿' },
                { id: 'nonveg', label: 'Non-Vegetarian', icon: '🍗' },
                { id: 'tandoor', label: 'Tandoor', icon: '🔥' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-6 lg:px-8 py-3 rounded-full text-[13px] tracking-wide font-medium transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'text-white'
                      : 'text-[#2D4A3E]/70 hover:text-[#2D4A3E]'
                  }`}
                >
                  {activeCategory === cat.id && (
                    <motion.div
                      layoutId="activeCategory"
                      className="absolute inset-0 bg-[#2D4A3E] rounded-full"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    <span>{cat.icon}</span>
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {menuItems[activeCategory as keyof typeof menuItems].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group relative bg-white rounded-[20px] p-7 hover:shadow-xl hover:shadow-[#B8954A]/5 transition-all duration-500 border border-[#B8954A]/5 hover:border-[#B8954A]/20 hover:-translate-y-1"
              >
                {item.popular && (
                  <div className="absolute -top-3 right-6">
                    <div className="bg-[#8B2635] text-white text-[10px] tracking-widest uppercase px-3 py-1 rounded-full font-medium">
                      Popular
                    </div>
                  </div>
                )}
                <div className="flex justify-between items-start mb-3">
                  <h3 className="serif text-[22px] text-[#2D4A3E] group-hover:text-[#B8954A] transition-colors" style={{ fontWeight: 600 }}>
                    {item.name}
                  </h3>
                  <span className="text-[18px] font-medium text-[#B8954A] ml-4">{item.price}</span>
                </div>
                <p className="text-[14px] leading-[1.6] text-[#2D4A3E]/60 font-light">{item.desc}</p>
                <div className="mt-4 pt-4 border-t border-[#B8954A]/5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[12px] text-[#2D4A3E]/50">Chef's recommendation</span>
                  <ArrowRight size={14} className="text-[#B8954A]" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-14">
            <button className="inline-flex items-center gap-2 text-[14px] tracking-wide font-medium text-[#2D4A3E] hover:text-[#B8954A] transition-colors group">
              View Complete Menu
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* Gallery / Featured Dishes */}
      <section id="gallery" className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-12 h-[1px] bg-[#B8954A]" />
                <span className="text-[11px] tracking-[0.25em] uppercase text-[#B8954A] font-medium">From Our Kitchen</span>
              </div>
              <h2 className="serif text-[44px] lg:text-[56px] leading-[1.1] text-[#2D4A3E]" style={{ fontWeight: 500 }}>
                A Feast For
                <br />
                <span className="italic">All Senses</span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-[15px] leading-[1.7] text-[#2D4A3E]/70 font-light">
                Every dish is plated with care, photographed with love, and served with pride.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { img: '/images/biryani.jpg', title: 'Hyderabadi Dum Biryani', desc: '21 spices, 3 hours, 1 legend' },
              { img: '/images/tandoori.jpg', title: 'Tandoori Platter', desc: 'Charcoal kissed perfection' },
              { img: '/images/paneer.jpg', title: 'Paneer Lababdar', desc: 'Creamy, rich, unforgettable' },
            ].map((dish, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-[24px]"
              >
                <img src={dish.img} alt={dish.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D4A3E]/80 via-[#2D4A3E]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="serif text-[28px] text-white mb-2" style={{ fontWeight: 600 }}>{dish.title}</h3>
                  <p className="text-white/80 text-[14px]">{dish.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Section */}
      <section id="visit" className="py-24 lg:py-32 bg-[#2D4A3E] text-[#FAF7F0] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FAF7F0' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-12 h-[1px] bg-[#B8954A]" />
                <span className="text-[11px] tracking-[0.25em] uppercase text-[#B8954A] font-medium">Visit Us</span>
              </div>
              
              <h2 className="serif text-[44px] lg:text-[56px] leading-[1.1] mb-8" style={{ fontWeight: 500 }}>
                Find Your Table
                <br />
                <span className="italic text-[#B8954A]">In Sathupally</span>
              </h2>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#B8954A]/15 flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin size={20} className="text-[#B8954A]" />
                  </div>
                  <div>
                    <h4 className="text-[13px] tracking-[0.18em] uppercase text-[#B8954A] font-medium mb-2">Location</h4>
                    <p className="text-[17px] leading-[1.6] text-[#FAF7F0]/90">
                      Main Road, Near Bus Stand<br />
                      Sathupally, Khammam District<br />
                      Telangana 507303
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#B8954A]/15 flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock size={20} className="text-[#B8954A]" />
                  </div>
                  <div>
                    <h4 className="text-[13px] tracking-[0.18em] uppercase text-[#B8954A] font-medium mb-2">Hours</h4>
                    <p className="text-[17px] leading-[1.6] text-[#FAF7F0]/90">
                      Monday - Sunday<br />
                      11:00 AM - 3:30 PM<br />
                      6:30 PM - 11:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#B8954A]/15 flex items-center justify-center flex-shrink-0 mt-1">
                    <Phone size={20} className="text-[#B8954A]" />
                  </div>
                  <div>
                    <h4 className="text-[13px] tracking-[0.18em] uppercase text-[#B8954A] font-medium mb-2">Reservations</h4>
                    <p className="text-[17px] leading-[1.6] text-[#FAF7F0]/90">
                      +91 98765 43210<br />
                      mythri.sathupally@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-12">
                <button className="bg-[#B8954A] text-white px-8 py-4 rounded-full text-[14px] tracking-wide font-medium hover:bg-[#a3823f] transition-all duration-300 hover:shadow-lg hover:shadow-black/20">
                  Reserve Table Now
                </button>
                <button className="px-8 py-4 rounded-full border border-[#FAF7F0]/20 hover:border-[#B8954A] text-[14px] tracking-wide font-medium transition-all duration-300 hover:bg-white/5">
                  Get Directions
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-[24px] overflow-hidden bg-[#FAF7F0]/5 backdrop-blur border border-[#FAF7F0]/10">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-12">
                    <MapPin size={48} className="text-[#B8954A] mx-auto mb-4" />
                    <h4 className="serif text-[24px] mb-2" style={{ fontWeight: 600 }}>We're Here</h4>
                    <p className="text-[14px] text-[#FAF7F0]/60 leading-relaxed">
                      Located in the heart of Sathupally,<br />
                      easy to find, hard to forget.
                    </p>
                    <div className="mt-6 pt-6 border-t border-[#FAF7F0]/10">
                      <p className="text-[12px] tracking-wider uppercase text-[#B8954A] mb-1">Parking Available</p>
                      <p className="text-[13px] text-[#FAF7F0]/70">Free parking for 20+ cars</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative */}
              <div className="absolute -top-6 -right-6 w-32 h-32 border border-[#B8954A]/20 rounded-full" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 border border-[#B8954A]/15 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#B8954A]/10 bg-[#F5F1E8]/50">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <div className="serif text-[24px] text-[#2D4A3E] leading-none" style={{ fontWeight: 600 }}>Mythri</div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#B8954A] font-medium mt-1">Family Restaurant</p>
            </div>
            
            <div className="flex items-center gap-8 text-[13px] text-[#2D4A3E]/60">
              <span>© 2024 Mythri Family Restaurant</span>
              <span className="hidden md:block">·</span>
              <span>Sathupally, Telangana</span>
              <span className="hidden md:block">·</span>
              <span>Made with ❤️ for families</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}