import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Michael Johnson",
    role: "Regular Client",
    content: "Best barbershop in Omaha! The attention to detail and premium service is unmatched. I always leave looking fresh and confident.",
    rating: 5,
    initial: "M"
  },
  {
    name: "David Rodriguez",
    role: "First-time Client",
    content: "The fade I got here was absolutely perfect. Professional, clean environment, and the staff really knows their craft. Highly recommend!",
    rating: 5,
    initial: "D"
  },
  {
    name: "Anthony Miller",
    role: "Nail Service Client",
    content: "Amazing nail service! As a guy, I was hesitant at first, but the experience was top-notch. Clean, professional, and great results.",
    rating: 5,
    initial: "A"
  }
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 bg-gradient-to-tl from-medium-gray via-soft-gray to-luxury-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16 scroll-reveal"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Client <span className="accent-shine">Reviews</span>
          </h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">
            See what our satisfied clients have to say about their experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              className="bg-pure-white p-8 rounded-3xl border border-steel-gray/20 shadow-lg relative overflow-hidden"
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                y: -8,
                rotateX: 5,
                boxShadow: "0 25px 50px rgba(255, 255, 255, 0.1)"
              }}
            >
              <motion.div 
                className="flex mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                viewport={{ once: true }}
              >
                {[...Array(review.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.2 + 0.4 + i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Star className="w-5 h-5 text-accent-red fill-current" />
                  </motion.div>
                ))}
              </motion.div>
              
              <motion.p 
                className="text-text-light mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
                viewport={{ once: true }}
              >
                "{review.content}"
              </motion.p>
              
              <motion.div 
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.6 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 bg-accent-red rounded-full flex items-center justify-center text-white font-bold mr-4">
                  {review.initial}
                </div>
                <div>
                  <div className="font-semibold text-text-dark">{review.name}</div>
                  <div className="text-text-light text-sm">{review.role}</div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
