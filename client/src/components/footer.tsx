import { motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-luxury-gray via-pure-white to-luxury-gray py-12 border-t border-silver-gray/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-3xl font-bold accent-shine mb-4"
            whileHover={{ scale: 1.05 }}
          >
            KING BARBER SHOP & NAILS
          </motion.h3>
          
          <motion.p 
            className="text-text-light mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Premium grooming services in Omaha, Nebraska
          </motion.p>
          
          <motion.div 
            className="flex justify-center space-x-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.a 
              href="tel:+14025021337" 
              className="text-accent-red hover:text-bright-red transition-colors p-2"
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Phone size={24} />
            </motion.a>
            <motion.a 
              href="https://www.google.com/maps/place/King+Barber+Shop+%26+Nails/@41.2409948,-96.1455774,12z" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent-blue hover:text-bright-blue transition-colors p-2"
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <MapPin size={24} />
            </motion.a>
          </motion.div>
          
          <motion.p 
            className="text-gray-500"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            &copy; 2024 King Barber Shop & Nails. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}
