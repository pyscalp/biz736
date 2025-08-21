import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {React.ReactNode} props.icon - The icon component.
 * @param {string} props.title - The card title.
 * @param {string} props.description - The card description.
 * @param {number} [props.delay=0] - Animation delay.
 */
const Card = ({ icon, title, description, delay = 0 }) => {
  return (
    <motion.div
      className="bg-secondary p-8 rounded-lg shadow-lg text-center h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary mx-auto mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-text-main">{description}</p>
    </motion.div>
  );
};

export default Card;