import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const galleryItems = [
  { id: 1, src: '/images/gallery-1.svg', title: 'Project Alpha', category: 'Corporate' },
  { id: 2, src: '/images/gallery-2.svg', title: 'Project Beta', category: 'Tech' },
  { id: 3, src: '/images/gallery-3.svg', title: 'Project Gamma', category: 'Real Estate' },
  { id: 4, src: '/images/gallery-4.svg', title: 'Project Delta', category: 'Corporate' },
  { id: 5, src: '/images/gallery-5.svg', title: 'Project Epsilon', category: 'Tech' },
  { id: 6, src: '/images/gallery-6.svg', title: 'Project Zeta', category: 'Real Estate' },
];

const categories = ['All', 'Corporate', 'Tech', 'Real Estate'];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImg, setSelectedImg] = useState(null);

  const filteredItems = selectedCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <PageTransition>
      <div className="bg-primary text-white min-h-screen">
        {/* Header Section */}
        <div className="bg-slate-900 py-24 sm:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 
              className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Our <span className="text-accent">Gallery</span>
            </motion.h1>
            <motion.p 
              className="mt-6 max-w-3xl mx-auto text-lg text-text-main"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              A visual showcase of our platform's versatility and impact across various industries.
            </motion.p>
          </div>
        </div>

        {/* Filter and Gallery Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex justify-center space-x-2 sm:space-x-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-sm sm:text-base font-medium rounded-full transition-colors duration-300 ${
                  selectedCategory === category
                    ? 'bg-accent text-white'
                    : 'bg-secondary text-text-main hover:bg-slate-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredItems.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative overflow-hidden rounded-lg cursor-pointer"
                  onClick={() => setSelectedImg(item.src)}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-500 flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {item.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImg(null)}
            >
              <motion.img
                layoutId={selectedImg}
                src={selectedImg}
                alt="Enlarged view"
                className="max-w-full max-h-full rounded-lg"
                initial={{ y: "-50vh", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "50vh", opacity: 0 }}
                transition={{ type: 'spring', stiffness: 120 }}
              />
              <motion.button
                className="absolute top-5 right-5 text-white bg-secondary rounded-full p-2"
                onClick={() => setSelectedImg(null)}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1, transition: { delay: 0.3 } }}
                exit={{ opacity: 0, scale: 0.5 }}
              >
                <X size={24} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
};

export default Gallery;