import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();

  const contactInfo = [
    {
      icon: MapPin,
      title: "Адреса",
      details: "м. Запоріжжя, вул. Соборний проспект, 123"
    },
    {
      icon: Phone,
      title: "Телефон",
      details: "+38 (061) 123-45-67"
    },
    {
      icon: Clock,
      title: "Режим роботи",
      details: "Пн-Нд: 09:00 - 20:00"
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@velocentr.zp.ua"
    }
  ];

  const ContactCard = ({ info, index }) => {
    const Icon = info.icon;
    const content = (
      <div className="text-center">
        <div className="w-12 h-12 bg-brand-green bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon className="w-6 h-6 text-brand-green" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {info.title}
        </h3>
        <p className="text-gray-600 text-sm">
          {info.details}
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
    <section id="contact" className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Контакти
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ми завжди раді вас бачити! Зв'яжіться з нами для бронювання або отримання додаткової інформації.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {contactInfo.map((info, index) => (
            <ContactCard key={index} info={info} index={index} />
          ))}
        </div>
        <div className="text-center">
          <div className="bg-white p-8 rounded-lg shadow-sm max-w-md mx-auto">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Готові до пригод?
            </h3>
            <p className="text-gray-600 mb-6 text-sm">
              Забронюйте велосипед прямо зараз та отримайте знижку 10%
            </p>
            <button className="btn-primary w-full">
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

export default Contact;