import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const AdditionalServices = () => {
  const shouldReduceMotion = useReducedMotion();

  const services = [
    {
      id: 1,
      title: "Безкоштовний",
      subtitle: "Інструктаж",
      description: "Навчання основам керування",
      icon: "🎓"
    },
    {
      id: 2,
      title: "Безкоштовне",
      subtitle: "Зберігання речей",
      description: "Камера схову для ваших речей",
      icon: "🔒"
    },
    {
      id: 3,
      title: "Фото",
      subtitle: "Для соціальних мереж",
      description: "Професійні фото для Instagram",
      icon: "📸"
    },
    {
      id: 4,
      title: "Екскурсії",
      subtitle: "Містом",
      description: "Гід покаже найкрасивіші місця",
      icon: "🗺️"
    }
  ];

  const ServiceCard = ({ service, index }) => {
    const content = (
      <div className="card text-center h-full">
        <div className="text-4xl mb-4">{service.icon}</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {service.title}
        </h3>
        <h4 className="text-lg font-semibold text-brand-green mb-3">
          {service.subtitle}
        </h4>
        <p className="text-gray-600 text-sm">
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
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Додаткові послуги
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

export default AdditionalServices;