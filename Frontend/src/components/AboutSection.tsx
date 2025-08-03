import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Shield, Globe, Users, TrendingUp, MapPin, DollarSign } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: Bot,
      title: "AI-Powered Matching",
      description: "Smart agents understand skills, culture fit, and career goals. Continuous learning from successful placements with personalized job recommendations."
    },
    {
      icon: Shield,
      title: "Decentralized & Secure",
      description: "Your data belongs to you, stored on blockchain. No single point of failure or control with transparent and tamper-proof employment contracts."
    },
    {
      icon: Globe,
      title: "Global & Inclusive",
      description: "Access worldwide opportunities with no geographical restrictions. Fair matching regardless of background."
    }
  ];

  const stats = [
    {
      icon: Users,
      value: "10K+",
      label: "Active AI Agents"
    },
    {
      icon: TrendingUp,
      value: "98%",
      label: "Match Success Rate"
    },
    {
      icon: MapPin,
      value: "50+",
      label: "Countries Supported"
    },
    {
      icon: DollarSign,
      value: "$0",
      label: "Platform Fees"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Revolutionizing Job Matching with AI & Blockchain
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the future of recruitment where artificial intelligence meets blockchain technology
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
            >
              <div className="glass rounded-2xl p-8 h-full border border-border/50 group-hover:border-primary/50 transition-all duration-300">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center group"
            >
              <div className="glass rounded-2xl p-6 border border-border/50 group-hover:border-primary/50 transition-all duration-300">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2 gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;