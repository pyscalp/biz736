import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Star, Users, Globe, Package } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import PageTransition from '../components/PageTransition';

const Home = () => {
  const headline = "Streamline Your Agreements".split(" ");

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary to-slate-900 text-white min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <motion.h1 
            className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-7xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {headline.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="inline-block mr-3"
              >
                {word}
              </motion.span>
            ))}
            <span className="text-accent">with Confidence.</span>
          </motion.h1>
          <motion.p 
            className="mt-6 max-w-2xl mx-auto text-lg text-text-main sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            kontrak yang provides a robust platform for creating, managing, and executing business contracts efficiently and securely.
          </motion.p>
          <motion.div 
            className="mt-10 flex justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <Button as={Link} to="/services" variant="primary" className="text-lg">
              Explore Services <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button as={Link} to="/contact" variant="secondary" className="text-lg">
              Get a Demo
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-primary sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              A Better Way to Manage Contracts
            </h2>
            <p className="mt-4 text-lg text-text-main">
              Everything you need, all in one place.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card 
              icon={<Package size={32} className="text-accent" />}
              title="Contract Templates"
              description="Start with professionally vetted templates for any business need."
              delay={0.1}
            />
            <Card 
              icon={<Users size={32} className="text-accent" />}
              title="Collaborative Workflow"
              description="Invite team members to review, edit, and approve contracts in real-time."
              delay={0.2}
            />
            <Card 
              icon={<Globe size={32} className="text-accent" />}
              title="Global Compliance"
              description="Stay compliant with international standards and regulations built-in."
              delay={0.3}
            />
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="bg-slate-900 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Star className="mx-auto h-12 w-12 text-yellow-400" />
          <h2 className="mt-6 text-3xl font-extrabold text-white">
            Trusted by Leading Businesses
          </h2>
          <blockquote className="mt-8">
            <p className="text-xl text-text-main">
              "kontrak yang has revolutionized our legal processes. What used to take weeks now takes days. The platform is intuitive, powerful, and an absolute game-changer for our team."
            </p>
            <footer className="mt-6">
              <p className="font-semibold text-white">Andi Wijaya</p>
              <p className="text-sm text-slate-400">CEO, Tech Solutions Inc.</p>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to Simplify Your Contracts?
          </h2>
          <p className="mt-4 text-lg text-text-main">
            Join hundreds of businesses transforming their contract management. Get started today.
          </p>
          <div className="mt-8">
            <Button as={Link} to="/contact" variant="primary" className="text-lg">
              Request a Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;