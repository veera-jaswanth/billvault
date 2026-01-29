import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './HeroPage.css';

const HeroPage = () => {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const [stats, setStats] = useState({
    bills: 0,
    users: 0,
    savings: 0
  });

  useEffect(() => {
    // Initialize particles.js
    if (window.particlesJS) {
      window.particlesJS('particles-js', {
        particles: {
          number: { value: 80, density: { enable: true, value_area: 800 } },
          color: { value: '#667eea' },
          shape: { type: 'circle' },
          opacity: { value: 0.5, random: true },
          size: { value: 3, random: true },
          line_linked: {
            enable: true,
            distance: 150,
            color: '#667eea',
            opacity: 0.4,
            width: 1
          },
          move: {
            enable: true,
            speed: 2,
            direction: 'none',
            random: true,
            straight: false,
            out_mode: 'out',
            bounce: false
          }
        },
        interactivity: {
          detect_on: 'canvas',
          events: {
            onhover: { enable: true, mode: 'repulse' },
            onclick: { enable: true, mode: 'push' },
            resize: true
          }
        },
        retina_detect: true
      });
    }

    // Animated counter effect
    const animateCounter = (target, setValue, duration = 2000) => {
      const start = 0;
      const increment = target / (duration / 16);
      let current = start;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setValue(target);
          clearInterval(timer);
        } else {
          setValue(Math.floor(current));
        }
      }, 16);
    };

    // Start counters after a delay
    setTimeout(() => {
      animateCounter(10000, (value) => setStats(prev => ({ ...prev, bills: value })));
      animateCounter(50000, (value) => setStats(prev => ({ ...prev, users: value })));
      animateCounter(2500000, (value) => setStats(prev => ({ ...prev, savings: value })));
    }, 1000);

    return () => {
      if (window.particlesJS && window.particlesJS.particles) {
        window.particlesJS.particles.canvas.el.remove();
      }
    };
  }, []);

  const handleGetStarted = () => {
    localStorage.setItem('billvault_hero_seen', 'true');
    navigate('/welcome');
  };

  const features = [
    {
      icon: '📱',
      title: 'AI Bill Scanning',
      description: 'Upload photos of your bills and let AI extract all the details automatically'
    },
    {
      icon: '📍',
      title: 'Location Tracking',
      description: 'Track where you spend and get insights about your shopping patterns'
    },
    {
      icon: '📊',
      title: 'Smart Analytics',
      description: 'Beautiful charts and insights to help you understand your spending habits'
    },
    {
      icon: '🎯',
      title: 'Return Reminders',
      description: 'Never miss a return deadline with smart notifications and reminders'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Busy Professional',
      content: 'BillVault Pro has saved me hours every month. The AI scanning is incredible!',
      avatar: 'SJ'
    },
    {
      name: 'Mike Chen',
      role: 'Small Business Owner',
      content: 'Finally, a bill management app that actually works. The analytics are game-changing.',
      avatar: 'MC'
    },
    {
      name: 'Emma Davis',
      role: 'Student',
      content: 'Love how easy it is to track my expenses. The interface is so beautiful and intuitive.',
      avatar: 'ED'
    }
  ];

  return (
    <div className="hero-page">
      {/* Particles Background */}
      <div id="particles-js" className="particles-container"></div>

      {/* Animated Gradient Mesh Background */}
      <div className="gradient-mesh">
        <div className="gradient-blob blob-1"></div>
        <div className="gradient-blob blob-2"></div>
        <div className="gradient-blob blob-3"></div>
      </div>

      {/* Hero Section */}
      <motion.section
        className="hero-section"
        style={{ y, opacity }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <div className="hero-content">
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Your Bills.
            <br />
            <span className="gradient-text">Your Control.</span>
            <br />
            <span className="typewriter">Simplified.</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            The premium bill management app powered by AI. Track, analyze, and never miss a return deadline again.
          </motion.p>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="stat-item">
              <div className="stat-number">{stats.bills.toLocaleString()}+</div>
              <div className="stat-label">Bills Tracked</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.users.toLocaleString()}+</div>
              <div className="stat-label">Happy Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">₹{stats.savings.toLocaleString()}</div>
              <div className="stat-label">Money Saved</div>
            </div>
          </motion.div>

          <motion.button
            className="hero-cta shimmer-button"
            onClick={handleGetStarted}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Try Demo
            <span className="shimmer"></span>
          </motion.button>
        </div>

        {/* Floating Bill Cards Animation */}
        <div className="floating-cards">
          <motion.div
            className="floating-card card-1"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <div className="card-icon">🛒</div>
            <div className="card-amount">₹2,450</div>
            <div className="card-merchant">Amazon</div>
          </motion.div>

          <motion.div
            className="floating-card card-2"
            animate={{
              y: [0, 15, 0],
              rotate: [0, -3, 0]
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5
            }}
          >
            <div className="card-icon">🍕</div>
            <div className="card-amount">₹850</div>
            <div className="card-merchant">Domino's</div>
          </motion.div>

          <motion.div
            className="floating-card card-3"
            animate={{
              y: [0, -25, 0],
              rotate: [0, 7, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1
            }}
          >
            <div className="card-icon">👕</div>
            <div className="card-amount">₹3,200</div>
            <div className="card-merchant">Zara</div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Why Choose BillVault Pro?
          </motion.h2>

          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  rotateY: 5,
                  rotateX: 5
                }}
                style={{
                  transformStyle: 'preserve-3d'
                }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            What Our Users Say
          </motion.h2>

          <div className="testimonials-carousel">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="testimonial-card glass-card"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="testimonial-avatar">
                  {testimonial.avatar}
                </div>
                <div className="testimonial-content">
                  <p className="testimonial-text">"{testimonial.content}"</p>
                  <div className="testimonial-author">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-role">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="cta-title">Ready to Take Control of Your Bills?</h2>
            <p className="cta-subtitle">Join thousands of users who have simplified their bill management with BillVault Pro.</p>
            <motion.button
              className="cta-button shimmer-button"
              onClick={handleGetStarted}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Free
              <span className="shimmer"></span>
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HeroPage;