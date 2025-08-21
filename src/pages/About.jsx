import React from 'react';
import { motion } from 'framer-motion';
import { Building, Users, Heart, Globe } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const TeamMemberCard = ({ name, role, imageUrl }) => (
  <div className="text-center">
    <div className="w-40 h-40 mx-auto bg-secondary rounded-full mb-4 flex items-center justify-center">
        <Users className="w-20 h-20 text-accent" />
    </div>
    <h3 className="text-xl font-bold text-white">{name}</h3>
    <p className="text-accent">{role}</p>
  </div>
);

const About = () => {
  return (
    <PageTransition>
      <div className="bg-primary text-white">
        {/* Header Section */}
        <div className="bg-slate-900 py-24 sm:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 
              className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              About <span className="text-accent">kontrak yang</span>
            </motion.h1>
            <motion.p 
              className="mt-6 max-w-3xl mx-auto text-lg text-text-main"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              We are dedicated to revolutionizing contract management through innovative technology and unwavering commitment to our clients.
            </motion.p>
          </div>
        </div>

        {/* Our Story Section */}
        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-white mb-4">Our Story</h2>
              <p className="text-text-main mb-4">
                Founded in 2020, kontrak yang was born from a simple observation: traditional contract processes are slow, opaque, and prone to error. We saw an opportunity to leverage technology to create a more efficient, transparent, and secure way for businesses to manage their most important documents.
              </p>
              <p className="text-text-main">
                From a small team of legal and tech experts, we've grown into a trusted partner for companies worldwide, helping them save time, reduce risk, and focus on what they do best.
              </p>
            </div>
            <motion.div 
              className="flex justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Building className="w-64 h-64 text-secondary" />
            </motion.div>
          </div>
        </section>

        {/* Mission & Values Section */}
        <section className="bg-slate-900 py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:text-center">
              <h2 className="text-base text-accent font-semibold tracking-wide uppercase">Our Core Principles</h2>
              <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                Mission, Vision, and Values
              </p>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-white mx-auto">
                  <Globe />
                </div>
                <h3 className="mt-5 text-lg leading-6 font-medium text-white">Our Mission</h3>
                <p className="mt-2 text-base text-text-main">To empower businesses of all sizes with simple, smart, and secure contract management solutions.</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-white mx-auto">
                  <Heart />
                </div>
                <h3 className="mt-5 text-lg leading-6 font-medium text-white">Our Values</h3>
                <p className="mt-2 text-base text-text-main">Integrity, Innovation, and Customer-Centricity guide every decision we make.</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-white mx-auto">
                  <Users />
                </div>
                <h3 className="mt-5 text-lg leading-6 font-medium text-white">Our Team</h3>
                <p className="mt-2 text-base text-text-main">A diverse group of passionate professionals dedicated to building the future of legal tech.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-white text-center mb-12">Meet the Leadership</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <TeamMemberCard name="Budi Santoso" role="Founder & CEO" />
              <TeamMemberCard name="Citra Lestari" role="Chief Technology Officer" />
              <TeamMemberCard name="Dewi Anggraini" role="Head of Product" />
              <TeamMemberCard name="Eko Prasetyo" role="Head of Legal" />
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default About;