import { motion } from "framer-motion";

const workItems = [
  {
    title: "Artistic Hair Design",
    image: "/work1.jpg"
  },
  {
    title: "Crown Fade Style", 
    image: "/work2.jpg"
  },
  {
    title: "Classic Professional Cut",
    image: "/work3.jpg"
  },
  {
    title: "Precision Neck Art",
    image: "/work4.jpg"
  }
];

export default function WorkSection() {
  return (
    <section id="work" className="py-20 bg-gradient-to-tr from-medium-gray via-soft-gray to-luxury-gray">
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
            className="text-xl text-text-light max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Witness the artistry and precision in every cut and style
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
          {workItems.map((item, index) => (
            <motion.div
              key={index}
              className="group relative cursor-pointer magnetic-pull wave-effect"
              initial={{ opacity: 0, y: 80, rotateX: -25, scale: 0.7 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 1.2, delay: index * 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -30, 
                rotateX: 10,
                rotateY: 8,
                scale: 1.05,
                boxShadow: "0 40px 80px rgba(0,0,0,0.12)"
              }}
            >
              <motion.div className="overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-br from-pure-white to-luxury-gray p-3">
                <motion.img 
                  src={item.image} 
                  alt={`Work example ${index + 1}`}
                  className="w-full h-80 object-cover rounded-2xl transition-all duration-900 group-hover:scale-125 group-hover:brightness-110 group-hover:contrast-115"
                  onLoad={() => console.log("Image loaded successfully:", item.image)}
                  onError={() => console.log("Image failed to load:", item.image)}
                  whileHover={{ scale: 1.25, rotate: 2 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
