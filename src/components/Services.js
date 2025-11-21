import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Services = () => {
  const shouldReduceMotion = useReducedMotion();

  const services = [
    {
      id: 1,
      icon: "🚴",
      title: "Оренда ровера",
      description: "Широкий вибір велосипедів для будь-якого віку та рівня підготовки. Від міських до гірських моделей."
    },
    {
      id: 2,
      icon: "🔧",
      title: "Оброблення мастила",
      description: "Професійне технічне обслуговування та ремонт велосипедів. Заміна деталей та налаштування."
    },
    {
      id: 3,
      icon: "🏔️",
      title: "Виїзні заходи",
      description: "Організовуємо групові велопоходи та екскурсії по мальовничих місцях Запорізької області."
    },
    {
      id: 4,
      icon: "🎓",
      title: "Інструктаж та старт",
      description: "Навчання основам керування велосипедом, правилам безпеки та техніці їзди для початківців."
    }
  ];

  const ServiceCard = ({ service, index }) => {
    const content = (
      <div className="card text-center h-full">
        <div className="text-4xl mb-4">{service.icon}</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          {service.title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {service.description}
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
    <section id="services" className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Послуги
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="btn-primary">
            ЗАБРОНЮВАТИ
          </button>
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

export default Services;