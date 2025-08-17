import { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from "gsap";
import { useEffect, useRef } from "react";
import './App.css'
import projectImg from './assets/project-img.png'
import cardImg from './assets/CardImg.jpg'
import project2 from './assets/project2.png'
import hotelApp from './assets/projects/hotel.webp'
import health from './assets/projects/health.jpg'
import iot from './assets/projects/iot.jpg'
import jewels from './assets/projects/jewels.webp'
import construction from './assets/projects/construction.webp'
import bill from './assets/projects/bill.png'
import Testimonials from './components/testimonials';
import WhyChooseUs from './components/whyChooseUs';
import ServiceCard from './components/ServiceCard';
import Footer from './components/Footer';


function App() {

  const services = [
    {
      name: "SE",
      title: "Custom Software Development",
      points: [
        "Tailored software solutions to meet your unique business requirements.",
        "End-to-end application design & development",
        "Scalable web & mobile solutions",
        "API & system integration",
        "Cloud deployment & migration",
      ],
    },
    {
      name: "UI",
      title: "UI Design & Branding",
      points: [
        "Wireframing",
        "Visual design",
        "Design systems",
        "Accessibility",
        "Interaction design",
      ],
    },
    {
      name: "MD",
      title: "Mobile App Development",
      points: [
        "Android Applications",
        "IOS Application",
        "Cross Platform Mobile Application",
        "Accessibility",
        "Interaction design",
      ],
    },
    {
      name: "CY",
      title: "Cybersecurity Solutions",
      points: [
        "Protect your digital assets with our comprehensive cybersecurity services.",
        "IOS Application",
        "Cross Platform Mobile Application",
        "Accessibility",
        "Interaction design",
      ],
    },
    {
      name: "ST",
      title: "Software Testing",
      points: [
        "Automation testing.",
        "Manual Testing",
        "Cross Platform Mobile Application",
        "Accessibility",
        "Interaction design",
      ],
    },
    {
      name: "DM",
      title: "Digital Marketing",
      points: [
        "SEO.",
        "Social Media Marketing",
        "Content Marketing & Strategy",
        "Paid Advertising (Google & Social Ads)",
        "Analytics & Performance Tracking",
      ],
    },
  ];

  useGSAP(() => {
    gsap.from('.hero-title', {
      opacity: 0,
      yPercent: -20,
      duration: 1,
      delay: 1,
    });

    gsap.from('.header-item', {
      opacity: 0,
      y: -50,
      duration: 1,
      stagger: 0.3
    });
    gsap.from(".hero-desc",
      {
        x:-20,
        opacity:0,
        delay:1,
        duration:0.5

      }

    )
  });




  return (
    <>
      <div className="header">
        <h2 className='logo header-item'>VIZIONEXL</h2>
        <div className="header-right">
          <button className='btn header-item'>Lets's Talk</button>
          <button className='header-item'>=</button>
        </div>
      </div>
      <div className='div-1'>
        <p className='hero-title'>
          Crafting remarkable and exciting customer-first brand experiences at
        </p>
        <p className='hero-title' style={{marginTop:"125px"}}>
          our
        </p>
        <h1 className='hero-text'>Studio</h1>
        <p className='hero-desc'>WHERE VISION MEETS EXCELLENCE</p>
      </div>
      <div className='div-2'>
        <h2 className='projects-heading'>Our Projects</h2>
        <div className="projects-grid">
          <div className="card">
            <div className="img-wrapper">
              <img className='project-img' src={hotelApp} height="1680px" width="1680px" alt="project image" />
            </div>
            <div className="project-dets">
              <h2>Restaurant Management System</h2>
              <p>A comprehensive restaurant suite built to streamline end-to-end operations. It features dynamic menu management, real-time table bookings, kitchen coordination, billing automation, and customer order tracking. Perfect for dine-in, takeaway, and delivery businesses looking to go digital.</p>
            </div>
          </div>
          <div className="card">
            <div className="img-wrapper">
              <img className='project-img' src={health} height="100px" alt="project image" />
            </div>
            <div className="project-dets">
              <h2>Healthcare Research Publication Portal</h2>
              <p>Designed for medical colleges and research institutions, this portal facilitates online article submissions, double-blind peer reviews, editorial workflows, and research dissemination. Built with security and integrity to support academic excellence in the medical research field.</p>
            </div>
          </div>
          <div className="card">
            <div className="img-wrapper">
              <img className='project-img' src={iot} alt="project image" />
            </div>
            <div className="project-dets">
              <h2>Embedded & IoT Projects</h2>
              <p>From smart homes to industrial IoT, our embedded systems leverage platforms like Arduino, Raspberry Pi, and ESP32. We've built automation solutions, energy monitoring tools, security systems, and robotic systems. Ideal for both commercial deployment and academic showcases.</p>
            </div>
          </div>
          <div className="card">
            <div className="img-wrapper">
              <img className='project-img' src={bill} alt="project image" />
            </div>
            <div className="project-dets">
              <h2>Custom Billing System</h2>
              <p>A flexible, plug-and-play billing system designed for small to mid-sized businesses including salons, retail stores, and clinics. Features include product/service listings, invoice generation, multi-tax support, discount management, and real-time reporting dashboards.</p>
            </div>
          </div>
          <div className="card">
            <div className="img-wrapper">
              <img className='project-img' src={jewels} height="1690px" alt="project image" />
            </div>
            <div className="project-dets">
              <h2>Jewelry Shop Management System</h2>
              <p>A robust solution built specifically for gold, silver, and diamond retailers. Enables live inventory tracking, purity-based categorization, rate adjustment as per market prices, billing, and customer relationship tracking. Integrated with SMS/email alerts for personalized marketing.</p>
            </div>
          </div>
          <div className="card">
            <div className="img-wrapper">
              <img className='project-img' src={construction} alt="project image" />
            </div>
            <div className="project-dets">
              <h2>Construction management System</h2>
              <p>Build a construction site management application</p>
            </div>
          </div>
        </div>


      </div>
      <Testimonials />

      <WhyChooseUs />


      <div className="spacer"></div>

      <div className='div-3'>
        <div className='div3-header'>
          <h1>
            Our services
          </h1>
          <p>What we used to call services in the 90s.</p>
        </div>
<div className="services-list">
  {services.map((service, index) => (
    <ServiceCard key={index} data={service} />
  ))}
</div>

      </div>

        <Footer/>
      
    </>
  )



}
export default App
