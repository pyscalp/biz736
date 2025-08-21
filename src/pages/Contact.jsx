import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Button from '../components/Button';

const Contact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    // Here you would typically send the data to a server
    alert('Thank you for your message! We will get back to you soon.');
  };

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
              Get in <span className="text-accent">Touch</span>
            </motion.h1>
            <motion.p 
              className="mt-6 max-w-3xl mx-auto text-lg text-text-main"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              We're here to help. Whether you have a question about our features, pricing, or anything else, our team is ready to answer all your questions.
            </motion.p>
          </div>
        </div>

        {/* Contact Form and Info */}
        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-extrabold text-white">Contact Information</h2>
                  <p className="mt-2 text-text-main">Fill up the form and our team will get back to you within 24 hours.</p>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Phone className="w-6 h-6 text-accent" />
                    <span className="text-lg text-text-main">+62 123 4567 890</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="w-6 h-6 text-accent" />
                    <span className="text-lg text-text-main">hello@kontrakyang.com</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-accent mt-1" />
                    <span className="text-lg text-text-main">123 Business Road, Suite 456<br/>Jakarta, 12345, Indonesia</span>
                  </div>
                </div>
                {/* Map Placeholder */}
                <div className="h-64 bg-secondary rounded-lg flex items-center justify-center">
                  <p className="text-text-main">Map Placeholder</p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-secondary p-8 rounded-lg shadow-lg">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text-main">Full Name</label>
                    <input 
                      type="text" 
                      id="name"
                      className="mt-1 block w-full bg-primary border-slate-600 rounded-md shadow-sm py-3 px-4 text-text-main focus:outline-none focus:ring-accent focus:border-accent"
                      {...register("name", { required: "Full name is required." })}
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-main">Email Address</label>
                    <input 
                      type="email" 
                      id="email"
                      className="mt-1 block w-full bg-primary border-slate-600 rounded-md shadow-sm py-3 px-4 text-text-main focus:outline-none focus:ring-accent focus:border-accent"
                      {...register("email", { 
                        required: "Email is required.",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Invalid email address."
                        }
                      })}
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text-main">Message</label>
                    <textarea 
                      id="message" 
                      rows="4"
                      className="mt-1 block w-full bg-primary border-slate-600 rounded-md shadow-sm py-3 px-4 text-text-main focus:outline-none focus:ring-accent focus:border-accent"
                      {...register("message", { required: "Message is required." })}
                    ></textarea>
                    {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>}
                  </div>
                  <div>
                    <Button type="submit" variant="primary" className="w-full">
                      Send Message <Send className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Contact;