// import React, { useState, useEffect } from "react";
// import "./Hero.css";
// const Hero = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   // Complete slide data for HR/Employee Management System
//   const slides = [
//     {
//       title: "Smart",
//       highlight: "Attendance",
//       subtitle: "Management",
//       description:
//         "Streamline employee attendance tracking with biometric integration, GPS location verification, and real-time reporting. Reduce manual errors and boost productivity with automated time management.",
//       primaryButton: "Start Tracking",
//       secondaryButton: "View Demo",
//       stats: [
//         { number: "98%", label: "Accuracy Rate" },
//         { number: "5K+", label: "Employees" },
//         { number: "24/7", label: "Monitoring" },
//       ],
//       card: {
//         title: "Attendance Dashboard",
//         status: "Live",
//         payments: [
//           {
//             title: "John Smith - Check In",
//             date: "Today, 9:00 AM",
//             amount: "Present",
//             type: "checkin",
//           },
//           {
//             title: "Sarah Wilson - Break",
//             date: "Today, 11:30 AM",
//             amount: "30 min",
//             type: "break",
//           },
//           {
//             title: "Mike Johnson - Check Out",
//             date: "Today, 6:15 PM",
//             amount: "9h 15m",
//             type: "checkout",
//           },
//         ],
//       },
//     },
//     {
//       title: "Advanced",
//       highlight: "Salary Settings",
//       subtitle: "& Payroll",
//       description:
//         "Configure complex salary structures, allowances, deductions, and tax calculations. Automate payroll processing with compliance management and detailed salary breakdowns for every employee.",
//       primaryButton: "Configure Payroll",
//       secondaryButton: "Know More",
//       stats: [
//         { number: "100%", label: "Compliance" },
//         { number: "50+", label: "Pay Components" },
//         { number: "1-Click", label: "Processing" },
//       ],
//       card: {
//         title: "Salary Configuration",
//         status: "Updated",
//         payments: [
//           {
//             title: "Basic Salary Setup",
//             date: "Department: IT",
//             amount: "$75,000",
//             type: "salary",
//           },
//           {
//             title: "Performance Bonus",
//             date: "Quarterly",
//             amount: "+15%",
//             type: "bonus",
//           },
//           {
//             title: "Tax Deductions",
//             date: "Annual",
//             amount: "-22%",
//             type: "deduction",
//           },
//         ],
//       },
//     },
//     // {
//     //   title: "Enterprise",
//     //   highlight: "Security",
//     //   subtitle: "Protection",
//     //   description: "Multi-layered security with role-based access control, data encryption, audit trails, and biometric authentication. Protect sensitive employee data with bank-level security standards.",
//     //   primaryButton: "Secure Now",
//     //   secondaryButton: "Security Audit",
//     //   stats: [
//     //     { number: "256-bit", label: "Encryption" },
//     //     { number: "99.99%", label: "Secure Uptime" },
//     //     { number: "ISO 27001", label: "Certified" }
//     //   ],
//     //   card: {
//     //     title: "Security Control Panel",
//     //     status: "Secured",
//     //     payments: [
//     //       { title: "Login Attempt - Admin", date: "2 mins ago", amount: "Success", type: "success" },
//     //       { title: "Data Backup", date: "Today, 3:00 AM", amount: "Complete", type: "backup" },
//     //       { title: "Security Scan", date: "Today, 1:00 AM", amount: "All Clear", type: "scan" }
//     //     ]
//     //   }
//     // }
//   ];

//   // Auto-advance carousel
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 5000); // Change slide every 5 seconds

//     return () => clearInterval(interval);
//   }, [slides.length]);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % slides.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
//   };

//   const goToSlide = (index) => {
//     setCurrentSlide(index);
//   };

//   const currentSlideData = slides[currentSlide];

//   // Helper function to get appropriate styling based on payment type
//   const getPaymentItemStyle = (type) => {
//     const styles = {
//       checkin: { backgroundColor: "rgba(16, 185, 129, 0.1)", color: "#10b981" },
//       checkout: { backgroundColor: "rgba(239, 68, 68, 0.1)", color: "#ef4444" },
//       break: { backgroundColor: "rgba(245, 158, 11, 0.1)", color: "#f59e0b" },
//       salary: { backgroundColor: "rgba(59, 130, 246, 0.1)", color: "#3b82f6" },
//       bonus: { backgroundColor: "rgba(16, 185, 129, 0.1)", color: "#10b981" },
//       deduction: {
//         backgroundColor: "rgba(239, 68, 68, 0.1)",
//         color: "#ef4444",
//       },
//       success: { backgroundColor: "rgba(16, 185, 129, 0.1)", color: "#10b981" },
//       backup: { backgroundColor: "rgba(99, 102, 241, 0.1)", color: "#6366f1" },
//       scan: { backgroundColor: "rgba(34, 197, 94, 0.1)", color: "#22c55e" },
//     };
//     return (
//       styles[type] || {
//         backgroundColor: "rgba(102, 126, 234, 0.1)",
//         color: "#667eea",
//       }
//     );
//   };

//   return (
//     <div className="hero">
//       <div className="hero-content">
//         <div className="hero-text" key={currentSlide}>
//           <h1 className="hero-title">
//             {currentSlideData.title}{" "}
//             <span className="highlight">{currentSlideData.highlight}</span>{" "}
//             {currentSlideData.subtitle}
//           </h1>
//           <p className="hero-description">{currentSlideData.description}</p>
//           <div className="hero-buttons">
//             <button className="btn btn-primary btn-large">
//               {currentSlideData.primaryButton}
//             </button>
//             <button className="btn btn-outline btn-large">
//               {currentSlideData.secondaryButton}
//             </button>
//           </div>
//           <div className="hero-stats">
//             {currentSlideData.stats.map((stat, index) => (
//               <div key={index} className="stat">
//                 <span className="stat-number">{stat.number}</span>
//                 <span className="stat-label">{stat.label}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="hero-visual">
//           <div className="carousel-container">
//             <div className="hero-card" key={`card-${currentSlide}`}>
//               <div className="card-header">
//                 <h3>{currentSlideData.card.title}</h3>
//                 <div className="card-status">
//                   <span className="status-dot"></span>
//                   <span>{currentSlideData.card.status}</span>
//                 </div>
//               </div>
//               <div className="card-content">
//                 {currentSlideData.card.payments.map((payment, index) => {
//                   const itemStyle = getPaymentItemStyle(payment.type);
//                   return (
//                     <div key={index} className="payment-item" style={itemStyle}>
//                       <div className="payment-info">
//                         <span className="payment-title">{payment.title}</span>
//                         <span className="payment-date">{payment.date}</span>
//                       </div>
//                       <span
//                         className="payment-amount"
//                         style={{ color: itemStyle.color }}
//                       >
//                         {payment.amount}
//                       </span>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Carousel Controls */}
//             {/* <button
//               className="carousel-btn carousel-prev"
//               onClick={prevSlide}
//               aria-label="Previous slide"
//             >
//               &#8249;
//             </button>
//             <button
//               className="carousel-btn carousel-next"
//               onClick={nextSlide}
//               aria-label="Next slide"
//             >
//               &#8250;
//             </button> */}
//           </div>

//           {/* <div className="floating-elements">
//             <div className="floating-card card-1">
//               <div className="icon">👥</div>
//               <span>Team</span>
//             </div>
//             <div className="floating-card card-2">
//               <div className="icon">⏰</div>
//               <span>Time</span>
//             </div>
//             <div className="floating-card card-3">
//               <div className="icon">🛡️</div>
//               <span>Secure</span>
//             </div>
//           </div> */}
//         </div>
//       </div>

//       {/* Carousel Indicators */}
//       <div className="carousel-indicators">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             className={`indicator ${index === currentSlide ? "active" : ""}`}
//             onClick={() => goToSlide(index)}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Hero;


import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import geofencingvideo  from "../../../assets/geofencing.MP4";
import incidentreportVideo from "../../../assets/incident report.MP4";
import patroltrackingVideo from "../../../assets/Patrol Tracking.MP4";
import automatedcheckinVideo from "../../../assets/Automated CheckIn.MP4";

import "./Hero.css";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [fade, setFade] = useState(false);

  const slides = [
    {
      title: "Smart Geofencing for Guard Tracking",
      description: (
        <>
          Geo-verified check-in and check-out ensures accurate,
          <br />
          location-based attendance — no manual
          <br />
          tracking needed
        </>
      ),
      video: geofencingvideo,
    },
     {
      title: (
        <>
          Instant Incident <br/> Reports
        </>
      ),
      description: (
        <>
          Guards can report incidents with photos, notes,
          <br />
          and locations instantly
        </>
      ),
      video: incidentreportVideo,
    },
   
    {
      title: "Track Patrol Routes",
      description: (
        <>
          Monitor patrol movements and missed checkpoints
          <br />
          instantly
        </>
      ),
      video: patroltrackingVideo,
    },
   
     {
      title: "Automated Guard Attendance",
      description: <>Real-time tracking and automated guard check-ins</>,
      video: automatedcheckinVideo,
    },
    {
      title: "Manage Clients and Branches Seamlessly",
      description: <>Manage multiple sites and guards from one portal</>,
      video: automatedcheckinVideo,
    },
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  // ✅ Handle fade effect smoothly without flash
  useEffect(() => {
    setFade(true);

    const timeout = setTimeout(() => {
      setFade(false);
    }, 800); // fade duration

    return () => clearTimeout(timeout);
  }, [currentSlide]);

  return (
    <section className="hero-banner">
      {/* Two layered videos for smooth crossfade */}
      {slides.map((slide, index) => (
        <video
          key={index}
          src={slide.video}
          autoPlay
          loop
          muted
          playsInline 
          preload="auto" 
          className="banner-video" 
          style={{
            opacity: index === currentSlide ? 1 : 0, 
            transition: "opacity 0.8s ease-in-out",
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ))}

      {/* Overlay + Text */}
      <div className="hero-overlay">
        <div className="hero-text">
          <h1 className="hero-title">{slides[currentSlide].title}</h1>
          <p className="hero-description">{slides[currentSlide].description}</p>
        </div>

        {/* Slide Controls */}
        <div className="hero-controls">
          <button onClick={prevSlide} className="hero-btn">
            <ChevronLeft size={25}/>
          </button>
          <button onClick={nextSlide} className="hero-btn">
            <ChevronRight size={25}/>
          </button>
        </div>
      </div>
    </section>
  );
};
export default Hero;


