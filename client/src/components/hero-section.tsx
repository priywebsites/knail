import { motion } from "framer-motion";
import { ChevronDown, Phone, Calendar } from "lucide-react";

export default function HeroSection() {
  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-medium-gray via-soft-gray to-luxury-gray overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-10 left-10 w-32 h-32 bg-steel-gray/20 morphing-shape"
          animate={{ 
            x: [0, 100, 0], 
            y: [0, 50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-20 right-20 w-24 h-24 bg-silver-gray/10 rounded-full pulse-glow"
          animate={{ 
            x: [0, -80, 0], 
            y: [0, -30, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent-red/20 rotate-float"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 slide-in-bounce"
            initial={{ opacity: 0, scale: 0.8, rotateX: -15 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            whileHover={{ scale: 1.02, rotateY: 2 }}
          >
            <span className="text-gold font-extrabold bg-gradient-to-r from-gold to-bright-gold bg-clip-text text-transparent">KING</span>
            <br />
            <span className="text-text-dark wave-effect">BARBERSHOP & NAILS</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-8 text-text-light max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Experience the finest in men's grooming and nail services in Omaha
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <motion.a 
              href="tel:+14025021337" 
              className="premium-gradient text-premium-black px-8 py-4 rounded-full font-semibold text-lg inline-flex items-center gap-2 hover:shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone size={20} />
              Book Appointment
            </motion.a>
            
            <motion.button 
              onClick={scrollToServices}
              className="border-2 border-accent-blue text-accent-blue px-8 py-4 rounded-full font-semibold text-lg hover:bg-accent-blue hover:text-white transition-all duration-300 inline-flex items-center gap-2 relative overflow-hidden"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Calendar size={20} />
              View Services
              <motion.div 
                className="absolute inset-0 bg-accent-blue opacity-0 hover:opacity-10"
                whileHover={{ opacity: 0.1 }}
              />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={scrollToServices}
      >
        <ChevronDown className="text-accent-red text-2xl" />
      </motion.div>
    </section>
  );
}
