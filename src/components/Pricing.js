import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Pricing = () => {
  const shouldReduceMotion = useReducedMotion();

  const plans = [
    {
      id: 1,
      name: "Schwinn Tandem",
      price: "2 год/хвилин",
      duration: "2 год/хвилин",
      features: [
        "Двомісний велосипед",
        "Ідеально для пар",
        "Комфортна посадка",
        "Безкоштовний шолом"
      ]
    },
    {
      id: 2,
      name: "Schwinn S1",
      price: "1 год/хвилин",
      duration: "1 год/хвилин",
      features: [
        "Міський велосипед",
        "21 швидкість",
        "Легкий алюмінієвий корпус",
        "Безкоштовний шолом"
      ]
    },
    {
      id: 3,
      name: "Nova Bi-1",
      price: "30 хвилин",
      duration: "30 хвилин",
      features: [
        "Електровелосипед",
        "До 50 км на заряді",
        "Швидкість до 25 км/год",
        "Безкоштовний шолом"
      ]
    }
  ];

  const PricingCard = ({ plan, index }) => {
    const content = (
      <div className="card h-full border-2 border-gray-200 hover:border-brand-green transition-colors duration-200">
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {plan.name}
          </h3>
          <div className="text-2xl font-bold text-brand-green mb-1">
            {plan.price}
          </div>
          <div className="text-sm text-gray-500">
            {plan.duration}
          </div>
        </div>
        <ul className="space-y-3 mb-8">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-center text-sm text-gray-600">
              <Check className="w-4 h-4 text-brand-green mr-2 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        <button className="btn-secondary w-full">
          ЗАБРОНЮВАТИ
        </button>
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
    <section id="pricing" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Прокатні велосипеди
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={plan.id} plan={plan} index={index} />
          ))}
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

export default Pricing;