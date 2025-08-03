import React from 'react';
import { motion } from 'framer-motion';
import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards';

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "The AI agent found me a perfect remote position that aligned with my skills and salary expectations. The blockchain-based contract gave me complete transparency and security.",
      name: "Sarah Chen",
      title: "Senior Developer at TechCorp"
    },
    {
      quote: "As an employer, this platform revolutionized our hiring process. The AI agents pre-screen candidates so well that our interview-to-hire ratio improved by 300%.",
      name: "Michael Rodriguez",
      title: "HR Director at InnovateLabs"
    },
    {
      quote: "Finally, a job platform where I own my data and the AI actually understands what I'm looking for. Got three interview requests in the first week!",
      name: "Priya Sharma",
      title: "Product Manager"
    },
    {
      quote: "The decentralized approach means no platform fees and direct communication with employers. It's like having a personal recruitment agent that never sleeps.",
      name: "David Thompson",
      title: "UX Designer"
    },
    {
      quote: "The smart contracts automated our entire hiring workflow. From candidate selection to contract negotiation, everything is transparent and efficient.",
      name: "Lisa Wang",
      title: "Startup Founder"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-secondary to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Trusted by Professionals Worldwide
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how JobMatch AI is transforming careers and companies across the globe
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative"
        >
          <InfiniteMovingCards
            items={testimonials}
            direction="right"
            speed="slow"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;