import React from 'react';
import { motion } from 'framer-motion';
import { Check, Package, Edit, Users } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Button from '../components/Button';

const ServiceCard = ({ icon, title, description, features, delay }) => (
  <motion.div 
    className="bg-secondary p-8 rounded-lg shadow-lg flex flex-col"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <div className="flex items-center gap-4 mb-4">
      <div className="flex-shrink-0 bg-primary p-3 rounded-full">{icon}</div>
      <h3 className="text-2xl font-bold text-white">{title}</h3>
    </div>
    <p className="text-text-main mb-6 flex-grow">{description}</p>
    <ul className="space-y-3 text-text-main">
      {features.map((feature, i) => (
        <li key={i} className="flex items-start">
          <Check className="h-5 w-5 text-accent mr-3 mt-1 flex-shrink-0" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

const PricingCard = ({ plan, price, description, features, popular = false }) => (
    <div className={`border rounded-lg p-8 flex flex-col ${popular ? 'border-accent' : 'border-slate-700'}`}>
        {popular && <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full self-start mb-4">MOST POPULAR</span>}
        <h3 className="text-2xl font-bold text-white">{plan}</h3>
        <p className="text-4xl font-extrabold text-white my-4">{price}<span className="text-base font-medium text-text-main">/mo</span></p>
        <p className="text-text-main mb-6">{description}</p>
        <ul className="space-y-3 text-text-main mb-8 flex-grow">
            {features.map((feature, i) => (
                <li key={i} className="flex items-start">
                    <Check className="h-5 w-5 text-accent mr-3 mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
        <Button variant={popular ? 'primary' : 'secondary'} className="w-full">Get Started</Button>
    </div>
);


const Services = () => {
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
              Our <span className="text-accent">Services</span>
            </motion.h1>
            <motion.p 
              className="mt-6 max-w-3xl mx-auto text-lg text-text-main"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Comprehensive solutions designed to streamline your entire contract lifecycle, from creation to execution and beyond.
            </motion.p>
          </div>
        </div>

        {/* Services Grid */}
        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 md:grid-cols-1 lg:grid-cols-3">
              <ServiceCard
                icon={<Package size={28} className="text-accent" />}
                title="Contract Drafting"
                description="Leverage our library of pre-approved templates or build custom contracts with our intuitive editor."
                features={["Vetted Template Library", "Clause Management", "Version Control", "AI-Powered Suggestions"]}
                delay={0.1}
              />
              <ServiceCard
                icon={<Users size={28} className="text-accent" />}
                title="Collaborative Negotiation"
                description="Streamline the review and negotiation process with real-time collaboration and a clear audit trail."
                features={["Internal & External Sharing", "Redlining & Comments", "Approval Workflows", "Secure Access Control"]}
                delay={0.2}
              />
              <ServiceCard
                icon={<Edit size={28} className="text-accent" />}
                title="E-Signature & Execution"
                description="Securely sign and execute agreements from anywhere, on any device, with legally binding e-signatures."
                features={["Legally Binding Signatures", "Mobile-Friendly Signing", "Automated Reminders", "Completion Certificates"]}
                delay={0.3}
              />
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="bg-slate-900 py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                        Flexible Pricing for Teams of All Sizes
                    </h2>
                    <p className="mt-4 text-lg text-text-main">
                        Choose the plan that's right for your business.
                    </p>
                </div>
                <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    <PricingCard 
                        plan="Starter"
                        price="$49"
                        description="For small teams and startups."
                        features={["Up to 5 users", "50 contracts/month", "Template Library", "E-Signature"]}
                    />
                    <PricingCard 
                        plan="Business"
                        price="$99"
                        description="For growing businesses that need more power."
                        features={["Up to 20 users", "200 contracts/month", "Collaboration Tools", "Approval Workflows"]}
                        popular={true}
                    />
                    <PricingCard 
                        plan="Enterprise"
                        price="Custom"
                        description="For large organizations with custom needs."
                        features={["Unlimited users", "Unlimited contracts", "Advanced Security", "Dedicated Support"]}
                    />
                </div>
            </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Services;