import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Star, MapPin } from 'lucide-react';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Reviews = () => {
  const shouldReduceMotion = useReducedMotion();

  const reviews = [
    {
      id: 1,
      image: "https://bc.zp.ua/wp-content/uploads/2023/05/review1.jpg",
      text: "Чудовий сервіс! Велосипеди в відмінному стані, персонал дуже привітний та професійний. Обов'язково повернемося ще!",
      author: "Олександр К.",
      rating: 5
    },
    {
      id: 2,
      image: "https://bc.zp.ua/wp-content/uploads/2023/05/review2.jpg",
      text: "Прекрасне місце для прокату велосипедів. Великий вибір, доступні ціни. Рекомендую всім любителям активного відпочинку!",
      author: "Марія П.",
      rating: 5
    },
    {
      id: 3,
      image: "https://bc.zp.ua/wp-content/uploads/2023/05/review3.jpg",
      text: "Відмінний досвід! Швидко оформили прокат, велосипед був у ідеальному стані. Дуже задоволені обслуговуванням.",
      author: "Дмитро С.",
      rating: 5
    }
  ];

  const ReviewCard = ({ review, index }) => {
    const content = (
      <div className="card h-full">
        <div className="aspect-w-16 aspect-h-9 mb-4">
          <img 
            src={review.image} 
            alt={`Відгук ${review.author}`}
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>
        <div className="flex items-center mb-3">
          {[...Array(review.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
          ))}
        </div>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
          {review.text}
        </p>
        <div className="flex items-center text-sm text-gray-500">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{review.author}</span>
        </div>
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
    <section id="reviews" className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Відгуки
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <ReviewCard key={review.id} review={review} index={index} />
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

export default Reviews;