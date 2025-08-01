import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-bl from-pure-white via-light-gray to-luxury-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16 scroll-reveal"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Find <span className="accent-shine">Us</span>
          </h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">
            Visit us at our premium location in Omaha
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div 
            className="scroll-reveal"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-pure-white p-8 rounded-3xl border border-steel-gray/20 shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-text-dark">Contact Information</h3>
              
              <div className="space-y-6">
                <motion.div 
                  className="flex items-center"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <MapPin className="text-accent-blue w-6 h-6 mr-4" />
                  <div>
                    <div className="font-semibold text-text-dark">Address</div>
                    <div className="text-text-light">5105 Center St, Omaha, NE 68106</div>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-center"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <Phone className="text-accent-red w-6 h-6 mr-4" />
                  <div>
                    <div className="font-semibold text-text-dark">Phone</div>
                    <a 
                      href="tel:+14025021337" 
                      className="text-accent-red hover:text-bright-red transition-colors"
                    >
                      (402) 502-1337
                    </a>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <Clock className="text-accent-blue w-6 h-6 mr-4 mt-1" />
                  <div>
                    <div className="font-semibold text-text-dark mb-2">Hours</div>
                    <div className="text-text-light space-y-1">
                      <div>Monday - Sunday</div>
                      <div>9:00 AM - 7:30 PM</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <motion.div 
                className="mt-8 pt-8 border-t border-luxury-gray"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <motion.a 
                  href="tel:+14025021337" 
                  className="premium-gradient text-premium-black px-8 py-4 rounded-full font-semibold text-lg inline-flex items-center w-full justify-center gap-2 hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Phone size={20} />
                  Call to Book Now
                </motion.a>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            className="scroll-reveal"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-soft-gray p-4 rounded-3xl h-96">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2999.123456789!2d-95.9931421!3d41.2409948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87938de9875fb695%3A0x77491acf843305dc!2sKing%20Barber%20Shop%20%26%20Nails!5e0!3m2!1sen!2sus!4v1673123456789!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '1rem' }}
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="King Barber Shop & Nails Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
