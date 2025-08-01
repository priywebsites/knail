import { motion } from "framer-motion";
import { Phone, Scissors, Zap, Sparkles, Crown, Users, Paintbrush } from "lucide-react";

const services = [
  {
    name: "Classic Fade",
    description: "Perfect blend from long to short, tailored to your style",
    price: 35,
    icon: Scissors
  },
  {
    name: "Skin Fade",
    description: "Ultra-precise fade down to the skin for a clean finish",
    price: 40,
    icon: Zap
  },
  {
    name: "Beard Trim & Style",
    description: "Expert beard shaping and maintenance for the perfect look",
    price: 25,
    icon: Sparkles
  },
  {
    name: "Hot Towel Shave",
    description: "Traditional straight razor shave with premium hot towel treatment",
    price: 45,
    icon: Crown
  },
  {
    name: "Designer Cut",
    description: "Custom styling and cut designed specifically for you",
    price: 50,
    icon: Paintbrush
  },
  {
    name: "Premium Nail Service",
    description: "Complete nail care including trimming, filing, and polish",
    price: 30,
    icon: Users
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-pure-white via-luxury-gray to-pure-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16 scroll-reveal"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4 floating-element"
            whileHover={{ scale: 1.02 }}
          >
            Our <span className="accent-shine">Premium</span> Services
          </motion.h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">
            Experience excellence with our expertly crafted grooming services
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.name}
                className="service-card-hover bg-gradient-to-br from-pure-white to-luxury-gray backdrop-blur-sm border border-steel-gray/10 rounded-3xl p-8 text-center relative overflow-hidden shadow-2xl magnetic-pull"
                initial={{ opacity: 0, y: 80, rotateX: -25, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -20, 
                  rotateX: 8,
                  rotateY: 5,
                  scale: 1.05,
                  boxShadow: "0 30px 60px rgba(0,0,0,0.08)"
                }}
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-steel-gray/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                
                <motion.div 
                  className="relative z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
                  viewport={{ once: true }}
                >
                  <motion.div 
                    className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-steel-gray to-charcoal rounded-2xl flex items-center justify-center"
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: 5,
                      background: "linear-gradient(to bottom right, var(--accent-red), var(--steel-gray))"
                    }}
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      y: { duration: 3, repeat: Infinity, delay: index * 0.5 }
                    }}
                  >
                    <IconComponent size={32} className="text-pure-white" />
                  </motion.div>
                </motion.div>
                
                <motion.h3 
                  className="text-2xl font-bold mb-4 text-text-dark"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 + 0.4 }}
                  viewport={{ once: true }}
                >
                  {service.name}
                </motion.h3>
                
                <motion.p 
                  className="text-text-light mb-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.15 + 0.5 }}
                  viewport={{ once: true }}
                >
                  {service.description}
                </motion.p>
                
                <motion.div 
                  className="text-3xl font-bold text-accent-red"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                >
                  ${service.price}
                </motion.div>
                
                <motion.div 
                  className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-accent-red to-steel-gray"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.15 + 0.7 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.a 
            href="tel:+14025021337" 
            className="premium-gradient text-premium-black px-8 py-4 rounded-full font-semibold text-lg inline-flex items-center gap-2 hover:shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Phone size={20} />
            Book Your Service
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
