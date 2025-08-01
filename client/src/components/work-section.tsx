import { motion } from "framer-motion";

const workItems = [
  {
    title: "Artistic Hair Design",
    image: "/Screenshot 2025-08-01 at 12.49.36 PM_1754070844447.png"
  },
  {
    title: "Crown Fade Style", 
    image: "/Screenshot 2025-08-01 at 12.50.01 PM_1754070844448.png"
  },
  {
    title: "Classic Professional Cut",
    image: "/Screenshot 2025-08-01 at 12.50.31 PM_1754070844450.png"
  },
  {
    title: "Precision Neck Art",
    image: "/Screenshot 2025-08-01 at 12.51.21 PM_1754070844450.png"
  }
];

export default function WorkSection() {
  return (
    <section id="work" className="py-20 bg-premium-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4 magnetic-hover glow-effect"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ 
              scale: 1.05,
              textShadow: "0 0 20px rgba(255, 255, 255, 0.5)"
            }}
          >
            Our <span className="accent-shine text-wave">Masterwork</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-silver-gray max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Witness the artistry and precision in every cut and style
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {workItems.map((item, index) => (
            <motion.div
              key={item.title}
              className="group relative overflow-hidden rounded-3xl gallery-item bg-steel-gray/20 backdrop-blur-sm border border-gray-800"
              initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                boxShadow: "0 25px 50px rgba(220, 38, 127, 0.3)"
              }}
            >
              <motion.img 
                src={item.image}
                className="w-full h-96 object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                whileHover={{ filter: "contrast(1.1) saturate(1.2)" }}
                onError={(e) => {
                  console.log("Image failed to load:", item.image);
                  e.currentTarget.style.display = 'none';
                }}
                onLoad={() => console.log("Image loaded successfully:", item.image)}
              />
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-premium-black via-transparent to-accent-red/20 opacity-40 group-hover:opacity-20 transition-opacity duration-500"
              />
              <motion.div 
                className="absolute top-4 right-4 w-3 h-3 bg-accent-red rounded-full"
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  delay: index * 0.5
                }}
              />
              <motion.div 
                className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-premium-black/90 to-transparent"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.4 }}
                viewport={{ once: true }}
              >
                <motion.h3 
                  className="text-xl font-bold text-white mb-2"
                  whileHover={{ x: 5 }}
                >
                  {item.title}
                </motion.h3>
                <motion.div 
                  className="w-12 h-1 bg-accent-red"
                  initial={{ width: 0 }}
                  whileInView={{ width: 48 }}
                  transition={{ duration: 0.8, delay: index * 0.2 + 0.6 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
