import { motion } from "framer-motion";
import { Crown } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-luxury-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="scroll-reveal"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="accent-shine">King Barber</span>
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              At King Barber Shop & Nails, we've been serving the Omaha community with premium grooming services that combine traditional craftsmanship with modern techniques.
            </p>
            <p className="text-lg text-gray-400 mb-8">
              Our skilled barbers and nail technicians are dedicated to providing an exceptional experience, ensuring every client leaves looking and feeling their absolute best. We pride ourselves on attention to detail, premium products, and personalized service.
            </p>
            
            <motion.div 
              className="flex items-center space-x-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-3xl font-bold text-accent-red">500+</div>
                <div className="text-gray-400">Happy Clients</div>
              </motion.div>
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-3xl font-bold text-accent-blue">5+</div>
                <div className="text-gray-400">Years Experience</div>
              </motion.div>
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-3xl font-bold text-accent-red">4.9</div>
                <div className="text-gray-400">Star Rating</div>
              </motion.div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.img 
              src="/Screenshot 2025-08-01 at 12.58.03 PM_1754071305559.png" 
              className="rounded-3xl shadow-2xl animate-float w-full h-auto object-cover"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              onError={(e) => {
                console.log("Team photo failed to load:", e.currentTarget.src);
                // Try fallback image
                e.currentTarget.src = "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
              }}
              onLoad={() => console.log("Team photo loaded successfully")}
            />
            <motion.div 
              className="absolute -bottom-6 -right-6 bg-accent-red text-white p-6 rounded-3xl shadow-2xl"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
                boxShadow: ["0 10px 25px rgba(220, 38, 127, 0.4)", "0 20px 40px rgba(220, 38, 127, 0.6)", "0 10px 25px rgba(220, 38, 127, 0.4)"]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <Crown size={32} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
