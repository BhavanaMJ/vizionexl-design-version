import { useState, useEffect } from "react";
import './testimonials.css'
import qoute from '../assets/qoutes.png'

const testimonials = [
  {
    quote: "Lucid has helped us reinvent our brand at every touch point, right from our logo.",
    author: "PARIK LAXMINARAYAN",
    role: "Enchanting Travels",
  },
  {
    quote: "Working with Lucid has been a game-changer for our marketing strategy.",
    author: "JANE DOE",
    role: "Creative Agency",
  },
  {
    quote: "Their design team is exceptional and delivers on time, every time.",
    author: "JOHN SMITH",
    role: "Tech Solutions",
  },
];

export default function TestimonialSection() {
  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(true); 
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
        setAnimate(false); 
      }, 500); 
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="testimonial-section">
      <div className="testimonial-content">
        <h2 className="title">Client Talk</h2>

        <div className={`quote-box ${animate ? "slide-up" : ""}`}>
            <img src={qoute} alt="" height="90px" className="qoute-img" />
          <p className="quote">{testimonials[current].quote}</p>
          <p className="author">{testimonials[current].author}</p>
          <p className="role">{testimonials[current].role}</p>
        </div>
      </div>

      <div className="dots">
        {testimonials.map((_, index) => (
          <span
            key={index}
            className={`dot ${current === index ? "active" : ""}`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </section>
  );
}
