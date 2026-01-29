import { useState, useEffect } from 'react';
import './OnboardingCarousel.css';

const slides = [
  {
    id: 1,
    icon: '📸',
    title: 'Scan & Store',
    text: 'Take a photo of any bill and let AI extract the details automatically'
  },
  {
    id: 2,
    icon: '📍',
    title: 'Auto-Detect Purchases',
    text: 'Get reminders to upload bills when you visit shopping locations'
  },
  {
    id: 3,
    icon: '📊',
    title: 'Track & Analyze',
    text: 'See where your money goes with beautiful insights and analytics'
  }
];

const OnboardingCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="onboarding-carousel">
      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
          >
            <div className="slide-icon">{slide.icon}</div>
            <h3 className="slide-title">{slide.title}</h3>
            <p className="slide-text">{slide.text}</p>
          </div>
        ))}
      </div>

      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default OnboardingCarousel;