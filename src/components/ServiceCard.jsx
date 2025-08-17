import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react"; 
import './serviceCard.css'

const ServiceCard = ({ data }) => {
  const cardRef = useRef(null);
  const bigTextRef = useRef(null);

  useGSAP(() => {
    const card = cardRef.current;
    const bigText = bigTextRef.current;

    const onEnter = () => {
      console.log("mouse enter");
      gsap.to(bigText, {
        paddingLeft: 0,
        fontSize: "25rem",
      });
      gsap.to(card, {
        gap: "20%",
      });
    };

    const onLeave = () => {
      console.log("mouse leave");
      gsap.to(bigText, {
        fontSize: "10rem",
        paddingLeft: "100px",
      });
      gsap.to(card, {
        gap: "50%",
      });
    };

    card.addEventListener("mouseenter", onEnter);
    card.addEventListener("mouseleave", onLeave);

    return () => {
      card.removeEventListener("mouseenter", onEnter);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []); 

  return (
    <div ref={cardRef} className="service-card">
      <h1 ref={bigTextRef} className="big-text">
        {data.name}
      </h1>
      <div className="service-content">
        <h2>{data.title}</h2>
        <ul>
          {data.points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ServiceCard;
