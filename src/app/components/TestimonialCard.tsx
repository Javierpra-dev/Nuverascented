import { Star } from "lucide-react";
import { motion } from "motion/react";

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  product: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

export function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-zinc-900 border border-yellow-600/20 rounded-2xl p-8 hover:shadow-2xl hover:shadow-yellow-600/20 hover:border-yellow-600/50 transition-all"
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${i < testimonial.rating ? "fill-yellow-500 text-yellow-500" : "text-white/20"}`}
          />
        ))}
      </div>

      {/* Comment */}
      <p className="text-white/70 mb-6 italic">"{testimonial.comment}"</p>

      {/* User Info */}
      <div>
        <p className="text-white">{testimonial.name}</p>
        <p className="text-white/50 text-sm">Purchased: {testimonial.product}</p>
      </div>
    </motion.div>
  );
}