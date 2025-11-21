import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Partners = () => {
  const shouldReduceMotion = useReducedMotion();

  const partners = [
    {
      id: 1,
      name: "Trek",
      logo: "https://bc.zp.ua/wp-content/uploads/2023/05/trek-logo.png"
    },
    {
      id: 2,
      name: "Schwinn",
      logo: "https://bc.zp.ua/wp-content/uploads/2023/05/schwinn-logo.png"
    },
    {
      id: 3,
      name: "Specialized",
      logo: "https://bc.zp.ua/wp-content/uploads/2023/05/specialized-logo.png"
    },
    {
      id: 4,
      name: "Giant",
      logo: "https://bc.zp.ua/wp-content/uploads/2023/05/giant-logo.png"
    }
  ];

  const sectionContent = (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-gray-600 mb-8">
            Наші партнери та виробники велосипедів, яким ми довіряємо
          </p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
          {partners.map((partner, index) => {
            const logoContent = (
              <div className="grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="h-12 lg:h-16 object-contain"
                />
              </div>
            );

            if (shouldReduceMotion) {
              return (
                <div key={partner.id}>
                  {logoContent}
                </div>
              );
            }

            return (
              <motion.div 
                key={partner.id}
                {...fadeUpPreset(index * 0.1, 0.6)}
              >
                {logoContent}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );

  if (shouldReduceMotion) {
    return sectionContent;
  }

  return (
    <motion.div {...fadeUpPreset(0.1, 1.0)}>
      {sectionContent}
    </motion.div>
  );
};

export default Partners;