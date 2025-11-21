import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <section className="bg-hero-pattern min-h-screen flex items-center justify-center text-center text-white pt-16">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10c0 5.55 3.84 10 9 11 1.09-.09 2.16-.31 3.16-.67.84-.31 1.64-.71 2.38-1.19.74-.48 1.42-1.04 2.02-1.67C19.16 23.55 22 18.55 22 13V7l-10-5z"/>
              </svg>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              ВЕЛО ЦЕНТР
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-white text-opacity-90">
              ЗАПОРІЖЖЯ
            </p>
            <button className="btn-primary bg-white text-brand-green hover:bg-gray-100 text-lg px-8 py-4">
              ЗАБРОНЮВАТИ
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <motion.section 
      {...fadeUpPreset(0.1, 0.8)}
      className="bg-hero-pattern min-h-screen flex items-center justify-center text-center text-white pt-16"
    >
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            {...fadeUpPreset(0.2, 0.6)}
            className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7v10c0 5.55 3.84 10 9 11 1.09-.09 2.16-.31 3.16-.67.84-.31 1.64-.71 2.38-1.19.74-.48 1.42-1.04 2.02-1.67C19.16 23.55 22 18.55 22 13V7l-10-5z"/>
            </svg>
          </motion.div>
          <motion.h1 
            {...fadeUpPreset(0.3, 0.8)}
            className="text-5xl lg:text-7xl font-bold mb-6"
          >
            ВЕЛО ЦЕНТР
          </motion.h1>
          <motion.p 
            {...fadeUpPreset(0.4, 0.6)}
            className="text-xl lg:text-2xl mb-8 text-white text-opacity-90"
          >
            ЗАПОРІЖЖЯ
          </motion.p>
          <motion.button 
            {...fadeUpPreset(0.5, 0.6)}
            className="btn-primary bg-white text-brand-green hover:bg-gray-100 text-lg px-8 py-4"
          >
            ЗАБРОНЮВАТИ
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;