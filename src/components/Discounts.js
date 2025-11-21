import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Discounts = () => {
  const shouldReduceMotion = useReducedMotion();

  const discounts = [
    {
      id: 1,
      title: "Прокат на 3 дні",
      subtitle: "Знижка 40%",
      discount: "-40%",
      color: "bg-blue-500"
    },
    {
      id: 2,
      title: "Студентський тариф",
      subtitle: "Знижка 40%",
      discount: "-40%",
      color: "bg-purple-500"
    },
    {
      id: 3,
      title: "Безготівковий розрахунок",
      subtitle: "Знижка 15%",
      discount: "-15%",
      color: "bg-green-500"
    },
    {
      id: 4,
      title: "Власники УБД",
      subtitle: "Знижка 10%",
      discount: "-10%",
      color: "bg-orange-500"
    },
    {
      id: 5,
      title: "Пенсіонери та воїни",
      subtitle: "Знижка 5%",
      discount: "-5%",
      color: "bg-red-500"
    }
  ];

  const DiscountCard = ({ discount, index }) => {
    const content = (
      <div className={`${discount.color} text-white p-6 rounded-lg text-center h-full`}>
        <div className="text-3xl font-bold mb-2">
          {discount.discount}
        </div>
        <h3 className="text-lg font-semibold mb-1">
          {discount.title}
        </h3>
        <p className="text-sm opacity-90">
          {discount.subtitle}
        </p>
      </div>
    );

    if (shouldReduceMotion) {
      return content;
    }

    return (
      <motion.div {...fadeUpPreset(index * 0.1, 0.8)}>
        {content}
      </motion.div>
    );
  };

  const sectionContent = (
    <section className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Пільги є!
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {discounts.map((discount, index) => (
            <DiscountCard key={discount.id} discount={discount} index={index} />
          ))}
        </div>
        <div className="text-center mt-12">
          <div className="bg-white p-6 rounded-lg inline-block shadow-sm">
            <p className="text-lg font-semibold text-gray-900 mb-2">
              Знижка <span className="text-brand-green">-10%</span> всім...
            </p>
            <p className="text-gray-600 text-sm">
              При бронюванні через наш сайт
            </p>
            <button className="btn-primary mt-4">
              ЗАБРОНЮВАТИ
            </button>
          </div>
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

export default Discounts;