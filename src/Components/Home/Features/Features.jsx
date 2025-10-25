// src/components/home/Features/Features.jsx
import React from "react";
import "./Features.css";

const Features = () => {
  const features = [
    {
      id: 1,
      icon: "🚀",
      title: "Lightning Fast",
      description:
        "Process payments in seconds with our optimized infrastructure. No more waiting for transactions to complete.",
      benefits: [
        "Sub-second processing",
        "Real-time notifications",
        "Instant settlements",
      ],
    },
    {
      id: 2,
      icon: "🔒",
      title: "Bank-Level Security",
      description:
        "Your data is protected with enterprise-grade encryption and compliance with international security standards.",
      benefits: [
        "256-bit SSL encryption",
        "PCI DSS compliant",
        "Multi-factor authentication",
      ],
    },
    {
      id: 3,
      icon: "📱",
      title: "Mobile First",
      description:
        "Seamlessly manage payments on any device. Our responsive design works perfectly on mobile, tablet, and desktop.",
      benefits: [
        "Native mobile apps",
        "Responsive web design",
        "Offline capabilities",
      ],
    },
    {
      id: 4,
      icon: "💡",
      title: "Smart Analytics",
      description:
        "Get detailed insights into your payment patterns with advanced analytics and reporting tools.",
      benefits: [
        "Real-time dashboards",
        "Custom reports",
        "Predictive analytics",
      ],
    },
    {
      id: 5,
      icon: "🌐",
      title: "Global Reach",
      description:
        "Accept payments from anywhere in the world with support for multiple currencies and payment methods.",
      benefits: ["150+ countries", "50+ currencies", "Local payment methods"],
    },
    {
      id: 6,
      icon: "⚙️",
      title: "Easy Integration",
      description:
        "Get started in minutes with our simple APIs and comprehensive documentation. No complex setup required.",
      benefits: ["RESTful APIs", "SDK libraries", "24/7 developer support"],
    },
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="features-header">
          <span className="features-badge">Features</span>
          <h2 className="features-title">
            Everything you need to manage payments
          </h2>
          <p className="features-description">
            Our comprehensive suite of tools and features makes payment
            processing simple, secure, and efficient for businesses of all
            sizes.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">
                <span>{feature.icon}</span>
              </div>
              <div className="feature-content">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <ul className="feature-benefits">
                  {feature.benefits.map((benefit, index) => (
                    <li key={index} className="benefit-item">
                      <span className="benefit-check">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="features-cta">
          <div className="cta-content">
            <h3>Ready to get started?</h3>
            <p>Join thousands of businesses already using EasyPagar</p>
            <button className="cta-button">
              Start Free Trial
              <span className="button-arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
