import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Michael R.",
    text: "Absolutely stunning work. My 5-year-old sports car looks better than the day I bought it. The ceramic coating is magic.",
  },
  {
    name: "Sarah T.",
    text: "Professional, punctual, and perfectionists. They managed to get out coffee stains I thought were permanent. Highly recommend!",
  },
  {
    name: "David L.",
    text: "The paint correction they did on my black SUV is flawless. No more swirl marks, just a deep, mirror-like gloss.",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
          <div className="flex justify-center gap-1 mb-2 text-yellow-500">
            {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" />)}
          </div>
          <p className="text-muted-foreground text-lg">5-Star Rated Service</p>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Carousel className="w-full max-w-3xl mx-auto">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <Card className="border-0 shadow-lg bg-background m-2">
                    <CardHeader className="pb-2">
                      <p className="font-bold text-xl">{testimonial.name}</p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-lg italic text-muted-foreground">"{testimonial.text}"</p>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
