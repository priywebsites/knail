import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const services = [
  {
    name: "Classic Fade",
    description: "Perfect blend from long to short, tailored to your style",
    price: 35,
    image: "https://images.unsplash.com/photo-1627889262957-c0bf6d3ddf77?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    name: "Skin Fade",
    description: "Ultra-precise fade down to the skin for a clean finish",
    price: 40,
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    name: "Beard Trim & Style",
    description: "Expert beard shaping and maintenance for the perfect look",
    price: 25,
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    name: "Hot Towel Shave",
    description: "Traditional straight razor shave with premium hot towel treatment",
    price: 45,
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    name: "Designer Cut",
    description: "Custom styling and cut designed specifically for you",
    price: 50,
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    name: "Premium Nail Service",
    description: "Complete nail care including trimming, filing, and polish",
    price: 30,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-luxury-gray">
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
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Experience excellence with our expertly crafted grooming services
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              className="service-card-hover bg-soft-gray rounded-3xl p-8 text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <motion.img 
                src={service.image} 
                alt={service.name} 
                className="w-full h-48 object-cover rounded-2xl mb-6"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
              <h3 className="text-2xl font-bold mb-4 text-accent-red">{service.name}</h3>
              <p className="text-gray-300 mb-6">{service.description}</p>
              <div className="text-3xl font-bold mb-4">${service.price}</div>
            </motion.div>
          ))}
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
