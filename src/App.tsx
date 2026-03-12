import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring, useMotionValueEvent } from 'motion/react';
import { MapPin, Phone, Instagram, Facebook, Clock, ChevronRight, Menu as MenuIcon, X } from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-k4-dark/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center">
            <img src="/logo.png" alt="K4 Logo" className="h-[65px] w-auto" />
          </div>
          
          <div className="hidden md:flex space-x-8 text-sm font-sans tracking-widest uppercase text-zinc-300">
            <a href="#about" className="hover:text-k4-gold transition-colors">Our Story</a>
            <a href="#experience" className="hover:text-k4-gold transition-colors">Experience</a>
            <a href="#menu" className="hover:text-k4-gold transition-colors">Menu</a>
            <a href="#location" className="hover:text-k4-gold transition-colors">Location</a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsOpen(true)} aria-label="Open menu">
            <MenuIcon size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-k4-dark flex flex-col items-center justify-center space-y-8"
          >
            <button className="absolute top-6 right-6 text-white" onClick={() => setIsOpen(false)} aria-label="Close menu">
              <X size={32} />
            </button>
            <a href="#about" onClick={() => setIsOpen(false)} className="text-3xl font-serif text-white hover:text-k4-gold transition-colors">Our Story</a>
            <a href="#experience" onClick={() => setIsOpen(false)} className="text-3xl font-serif text-white hover:text-k4-gold transition-colors">Experience</a>
            <a href="#menu" onClick={() => setIsOpen(false)} className="text-3xl font-serif text-white hover:text-k4-gold transition-colors">Menu</a>
            <a href="#location" onClick={() => setIsOpen(false)} className="text-3xl font-serif text-white hover:text-k4-gold transition-colors">Location</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-k4-dark">
      {/* Clean Parallax Background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0 will-change-transform">
        <img 
          src="/hero.jpg" 
          alt="Restaurant Interior" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-k4-dark/30 via-k4-dark/40 to-k4-dark"></div>
      </motion.div>

      {/* Clean, Elegant Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center px-6 w-full max-w-5xl mx-auto mt-20 flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="flex items-center space-x-4 mb-6"
        >
          <div className="h-[1px] w-8 md:w-16 bg-k4-gold"></div>
          <span className="text-k4-gold font-sans uppercase text-xs md:text-sm font-medium tracking-[0.3em]">
            Welcome to K4
          </span>
          <div className="h-[1px] w-8 md:w-16 bg-k4-gold"></div>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-6xl lg:text-8xl font-serif font-light text-white leading-tight tracking-tight mb-8"
        >
          Where Culinary Art <br className="hidden md:block" />
          <span className="italic text-zinc-300">Meets Urban Elegance</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="text-zinc-400 font-sans text-sm md:text-base max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Experience an unforgettable dining journey in the heart of Visakhapatnam. 
          Impeccable service, exquisite flavors, and a vibrant city atmosphere await.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <a href="tel:+919000199881" className="bg-k4-gold text-k4-dark px-8 py-4 text-sm font-sans tracking-widest uppercase hover:bg-white transition-colors duration-300">
            Book a Table
          </a>
          <a href="tel:+919000199881" className="group flex items-center space-x-2 text-white hover:text-k4-gold transition-colors duration-300">
            <span className="font-sans tracking-widest uppercase text-sm border-b border-transparent group-hover:border-k4-gold pb-1 transition-all">Order Now</span>
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </motion.div>

      {/* Elegant Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-30"
      >
        <div className="w-[1px] h-16 md:h-24 bg-zinc-800 relative overflow-hidden">
          <motion.div 
            animate={{ y: [-100, 100] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-full h-full bg-k4-gold absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
};

const Highlights = () => {
  const features = [
    {
      title: "Authentic Pulavs",
      desc: "Experience the rich, aromatic flavors of our traditional pulavs, crafted with secret spices and homely recipes.",
      icon: "🥘"
    },
    {
      title: "Street Food & Breakfasts",
      desc: "Start your day right or satisfy your cravings with our mouthwatering street food delicacies and classic breakfasts.",
      icon: "🌟"
    },
    {
      title: "Served Fresh, With Love",
      desc: "Every dish is prepared fresh to order, bringing you the warmth and comfort of a home-cooked meal.",
      icon: "❤️"
    }
  ];

  return (
    <section className="py-16 md:py-32 bg-k4-dark relative z-10 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-k4-gold font-sans tracking-[0.2em] uppercase text-sm mb-4 block">Our Promise</span>
          <h2 className="text-4xl md:text-6xl font-serif text-white">Crafted With Passion</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-[#0d0d0d] p-8 md:p-10 border border-zinc-800 hover:border-k4-gold/50 transition-colors duration-500 group">
              <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-500">{feature.icon}</div>
              <h3 className="text-2xl font-serif text-white mb-4">{feature.title}</h3>
              <p className="text-zinc-400 font-sans leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-16 md:py-32 bg-[#0a0a0a] relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative">
            <img 
              src="/chefs.jpg" 
              alt="Chefs Kamal and Kavitha" 
              className="w-full h-auto max-h-[600px] object-cover rounded-sm shadow-2xl"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 bg-k4-gold text-k4-dark p-5 md:p-8 shadow-xl z-10">
              <span className="font-sans text-xs md:text-sm uppercase tracking-widest font-bold leading-relaxed">Years of Experience<br/>& Dedication</span>
            </div>
          </div>
          <div>
            <span className="text-k4-gold font-sans tracking-[0.2em] uppercase text-sm mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 md:mb-8">Meet The Culinary Visionaries</h2>
            <p className="text-zinc-400 font-sans leading-relaxed mb-6 text-lg">
              At the heart of K4's kitchen are our esteemed Head Chefs, <span className="text-white font-medium">Kamal and Kavitha</span>. With years of combined culinary mastery, they bring an unparalleled passion for authentic flavors and innovative cooking techniques.
            </p>
            <p className="text-zinc-400 font-sans leading-relaxed mb-10 text-lg">
              Their journey began in the bustling streets of traditional food markets, where they mastered the art of blending secret spices and heritage recipes. Today, they lead our kitchen with a singular vision: to serve food that not only tastes extraordinary but feels like home.
            </p>
            <div className="grid grid-cols-2 gap-8 border-t border-zinc-800 pt-10">
              <div>
                <h4 className="text-2xl font-serif text-white mb-2">Chef Kamal</h4>
                <p className="text-sm text-zinc-500 font-sans uppercase tracking-wider">Master of Spices</p>
              </div>
              <div>
                <h4 className="text-2xl font-serif text-white mb-2">Chef Kavitha</h4>
                <p className="text-sm text-zinc-500 font-sans uppercase tracking-wider">Heritage Recipes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HorizontalScroll = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const x = useTransform(smoothProgress, [0, 1], ["5%", "-75%"]);

  const items = [
    {
      title: "The Ambiance",
      desc: "Immerse yourself in an atmosphere of refined elegance, where every detail is curated for your comfort.",
      img: "/ambiance.jpg"
    },
    {
      title: "Refreshing Beverages",
      desc: "Handcrafted mocktails and traditional drinks that perfectly complement our spicy culinary offerings.",
      img: "/beverages.jpg"
    },
    {
      title: "Private Dining",
      desc: "Exclusive spaces designed for intimate gatherings and memorable celebrations.",
      img: "/private-dining.jpg"
    },
    {
      title: "Urban Oasis",
      desc: "A vibrant escape in the bustling city center, offering a sophisticated retreat for the senses.",
      img: "/urban-oasis.jpg"
    }
  ];

  return (
    <section ref={targetRef} id="experience" className="relative h-[400vh] bg-k4-dark">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="absolute top-1/4 left-10 md:left-20 z-0 pointer-events-none">
          <h2 className="text-[15vw] leading-none font-serif text-white opacity-5 whitespace-nowrap">THE EXPERIENCE</h2>
        </div>
        
        <motion.div style={{ x }} className="flex gap-12 md:gap-24 px-10 md:px-32 z-10 items-center will-change-transform">
          {items.map((item, index) => (
            <div key={index} className="w-[90vw] md:w-[70vw] lg:w-[50vw] h-[70vh] md:h-[80vh] flex-shrink-0 relative group origin-bottom hover:-rotate-2 transition-transform duration-700">
              <div className="w-full h-full overflow-hidden rounded-sm shadow-2xl shadow-black">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
              </div>
              <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full">
                <span className="text-k4-gold font-sans tracking-[0.3em] uppercase text-xs md:text-sm mb-2 md:mb-4 block">0{index + 1}</span>
                <h3 className="text-4xl md:text-7xl font-serif text-white mb-4 md:mb-6 leading-none">{item.title}</h3>
                <p className="text-zinc-300 font-sans text-sm md:text-lg max-w-lg leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Menu = () => {
  const categories = [
    {
      name: "Morning Breakfasts",
      items: [
        { name: "Ghee Roast Dosa", price: "₹150", desc: "Crispy golden dosa roasted in pure ghee, served with fresh chutneys" },
        { name: "Podi Idli", price: "₹120", desc: "Steamed rice cakes tossed in spicy lentil powder and ghee" },
        { name: "Pesarattu Upma", price: "₹180", desc: "Green gram crepe stuffed with savory semolina upma" },
        { name: "Filter Coffee", price: "₹80", desc: "Authentic South Indian filter coffee to start your day" }
      ]
    },
    {
      name: "Street Food Specials",
      items: [
        { name: "Mirapakaya Bajji", price: "₹150", desc: "Crispy stuffed green chilli fritters, a classic street delicacy" },
        { name: "Punugulu", price: "₹120", desc: "Crispy deep-fried snack made from rice and urad dal batter" },
        { name: "Chaat Platter", price: "₹250", desc: "A tangy, spicy, and sweet mix of popular street chaats" },
        { name: "Kodi Pakodi", price: "₹350", desc: "Spicy and crunchy chicken fritters tossed with curry leaves" }
      ]
    },
    {
      name: "Authentic Pulavs",
      items: [
        { name: "Raju Gari Kodi Pulao", price: "₹450", desc: "Traditional Godavari style chicken pulao with rich spices" },
        { name: "Mutton Kheema Pulav", price: "₹550", desc: "Aromatic basmati rice cooked with minced meat and secret spices" },
        { name: "Gutti Vankaya Pulav", price: "₹350", desc: "Flavorful rice cooked with stuffed baby eggplants" },
        { name: "Prawns Chittimutyalu Pulav", price: "₹600", desc: "Short grain rice cooked with fresh coastal prawns" }
      ]
    },
    {
      name: "Homely Recipes",
      items: [
        { name: "Pappu Annam & Avakaya", price: "₹250", desc: "Comforting dal and rice served with spicy mango pickle and ghee" },
        { name: "Natukodi Pulusu", price: "₹450", desc: "Country chicken cooked in a rustic, fiery village-style gravy" },
        { name: "Chepala Pulusu", price: "₹500", desc: "Traditional spicy and tangy fish curry with tamarind" },
        { name: "Gongura Mamsam", price: "₹650", desc: "Tender mutton slow-cooked with sour sorrel leaves" }
      ]
    }
  ];

  return (
    <section id="menu" className="py-16 md:py-32 bg-[#0d0d0d] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-20">
          <span className="text-k4-gold font-sans tracking-[0.2em] uppercase text-sm mb-4 block">Our Specialties</span>
          <h2 className="text-4xl md:text-7xl font-serif text-white">The Menu</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-24">
          {categories.map((category, idx) => (
            <div key={idx}>
              <h3 className="text-3xl font-serif text-white mb-10 border-b border-zinc-800 pb-4">{category.name}</h3>
              <div className="space-y-8">
                {category.items.map((item, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-xl font-serif text-zinc-100 group-hover:text-k4-gold transition-colors">{item.name}</h4>
                      <div className="flex-grow border-b border-dotted border-zinc-700 mx-4 opacity-30"></div>
                      <span className="font-sans text-k4-gold">{item.price}</span>
                    </div>
                    <p className="text-zinc-500 font-sans text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="location" className="py-16 md:py-32 bg-k4-dark border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <span className="text-k4-gold font-sans tracking-[0.2em] uppercase text-sm mb-4 block">Visit Us</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 md:mb-10">Find K4</h2>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <MapPin className="text-k4-gold mt-1" size={24} />
                <div>
                  <h4 className="text-lg font-sans text-white mb-1">Address</h4>
                  <p className="text-zinc-400 font-sans leading-relaxed">
                    Ram Nagar<br />
                    Visakhapatnam, Andhra Pradesh 530002<br />
                    India
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Clock className="text-k4-gold mt-1" size={24} />
                <div>
                  <h4 className="text-lg font-sans text-white mb-1">Hours</h4>
                  <p className="text-zinc-400 font-sans leading-relaxed">
                    Mon - Thu: 12:00 PM - 11:00 PM<br />
                    Fri - Sun: 12:00 PM - 12:00 AM
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Phone className="text-k4-gold mt-1" size={24} />
                <div>
                  <h4 className="text-lg font-sans text-white mb-1">Contact</h4>
                  <p className="text-zinc-400 font-sans leading-relaxed">
                    +91 90001 99881
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="h-[350px] md:h-[500px] w-full bg-zinc-900 rounded-xl overflow-hidden relative group border border-zinc-800 shadow-2xl">
            <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-xl z-10"></div>
            
            {/* Custom Map Overlay Card */}
            <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20 bg-black/80 backdrop-blur-md border border-zinc-800 p-3 md:p-4 rounded-lg shadow-xl transform group-hover:-translate-y-1 transition-transform duration-500 pointer-events-none">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-k4-gold/20 rounded-full flex items-center justify-center">
                  <MapPin className="text-k4-gold" size={20} />
                </div>
                <div>
                  <h5 className="text-white font-serif text-lg leading-none mb-1">K4 Restaurant</h5>
                  <p className="text-zinc-400 font-sans text-xs uppercase tracking-wider">Ram Nagar, Vizag</p>
                </div>
              </div>
            </div>

            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15198.668742289458!2d83.3005652!3d17.7231276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39431389b69ce7%3A0x889270682283a1f8!2sRam%20Nagar%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1709664532145!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="opacity-80 hover:opacity-100 transition-opacity duration-500 saturate-50 hover:saturate-100"
              title="Google Maps Location"
            ></iframe>

            {/* Get Directions Button */}
            <div className="absolute bottom-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
              <a 
                href="https://maps.google.com/?q=Ram+Nagar,+Visakhapatnam,+Andhra+Pradesh" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-k4-gold text-k4-dark px-6 py-3 text-xs font-sans tracking-widest uppercase hover:bg-white transition-colors flex items-center space-x-2 rounded-sm shadow-lg"
              >
                <span>Get Directions</span>
                <ChevronRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black py-12 md:py-20 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
          <div className="md:col-span-1 flex flex-col items-center md:items-start">
            <img src="/logo.png" alt="K4 Logo" className="h-24 md:h-32 w-auto mb-6" loading="lazy" decoding="async" />
            <p className="text-zinc-500 text-sm text-center md:text-left leading-relaxed">
              Experience the authentic taste of tradition, crafted with passion and served with love.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-serif text-xl mb-6">Explore</h4>
            <ul className="space-y-4 text-center md:text-left">
              <li><a href="#menu" className="text-zinc-400 hover:text-k4-gold transition-colors text-sm uppercase tracking-wider">Menu</a></li>
              <li><a href="#about" className="text-zinc-400 hover:text-k4-gold transition-colors text-sm uppercase tracking-wider">Our Story</a></li>
              <li><a href="#location" className="text-zinc-400 hover:text-k4-gold transition-colors text-sm uppercase tracking-wider">Visit Us</a></li>
            </ul>
          </div>
          
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-serif text-xl mb-6">Visit</h4>
            <p className="text-zinc-400 text-sm text-center md:text-left leading-relaxed mb-4">
              Ram Nagar<br />
              Visakhapatnam<br />
              Andhra Pradesh
            </p>
            <p className="text-k4-gold text-sm font-medium">
              +91 90001 99881
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-serif text-xl mb-6">Connect</h4>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/k4restaurant/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-k4-gold hover:border-k4-gold transition-all">
                <Instagram size={18} />
              </a>
              <a href="https://www.facebook.com/p/K4-Restaurant-61577250770929/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-k4-gold hover:border-k4-gold transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center">
          <div className="text-zinc-600 font-sans text-xs tracking-widest uppercase text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} K4 Restaurant. All rights reserved.
          </div>
          <div className="text-zinc-600 font-sans text-xs tracking-widest uppercase text-center md:text-right">
            Designed with passion
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-k4-dark text-zinc-50 font-sans selection:bg-k4-gold selection:text-k4-dark">
      <div className="bg-noise"></div>
      <Navbar />
      <Hero />
      <Highlights />
      <About />
      <HorizontalScroll />
      <Menu />
      <Location />
      <Footer />
    </div>
  );
}
