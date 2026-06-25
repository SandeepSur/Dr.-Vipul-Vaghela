import { motion } from "framer-motion";

export function BeforeAfterGallery() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">The Difference is Clear</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Real results from our studio.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden shadow-2xl relative"
          >
            <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-4 py-1 rounded font-bold z-10">BEFORE</div>
            <img src="/before.png" alt="Dirty car before detailing" className="w-full aspect-square object-cover" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden shadow-2xl relative"
          >
            <div className="absolute top-4 right-4 bg-success text-white px-4 py-1 rounded font-bold z-10">AFTER</div>
            <img src="/after.png" alt="Clean car after detailing" className="w-full aspect-square object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
