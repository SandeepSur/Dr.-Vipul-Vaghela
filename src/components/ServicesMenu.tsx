import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Sparkles, Droplets, Shield } from "lucide-react";

const services = [
  {
    title: "Interior Detailing",
    description: "Deep cleaning and conditioning of all interior surfaces.",
    price: "From $150",
    icon: Sparkles,
  },
  {
    title: "Exterior Wash & Wax",
    description: "Hand wash, clay bar treatment, and premium carnauba wax.",
    price: "From $100",
    icon: Droplets,
  },
  {
    title: "Ceramic Coating",
    description: "Multi-year protection with a mirror-like high gloss finish.",
    price: "From $600",
    icon: Shield,
  }
];

export function ServicesMenu() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Premium Packages</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Choose the level of care your vehicle deserves.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full flex flex-col hover:border-primary transition-colors cursor-default">
                <CardHeader>
                  <service.icon className="w-12 h-12 mb-4 text-primary" />
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="font-bold text-xl">{service.price}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">Select Package</Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
