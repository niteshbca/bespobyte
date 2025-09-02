import { useState } from "react";
import "./App.css";
import heroImage from "./assets/labels.png";
import aboutImg from "./assets/about.png";
 import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import socialhandles from "./assets/Frame 86.png";
import mail from "./assets/image.png";
import arrow from "./assets/arrow.png";
function App() {
  const [count, setCount] = useState(0);

  const services = [
    {
      id: "01",
      title: "Website Development",
      desc: "We craft responsive, visually engaging websites that work flawlessly across devices tailored to reflect your brand and achieve your goals.",
      icon: "🌐",
    },
    {
      id: "02",
      title: "Desktop Application",
      desc: "Custom software for Windows and macOS that boosts productivity, streamlines operations, and delivers a smooth desktop experience.",
      icon: "🖥️",
    },
    {
      id: "03",
      title: "Mobile App",
      desc: "We build powerful, user-friendly mobile apps for both Android and iOS optimized for performance, usability, and scalability.",
      icon: "📱",
    },
    {
      id: "04",
      title: "Tablet Application",
      desc: "Specialized tablet apps designed for larger screens ideal for business tools, dashboards, and immersive customer experiences on iPad and Android tablets.",
      icon: "💻",
    },
  ];
  return (
    <>
      <nav className="navbar">
        <div className="logo-section">
          <div className="logo"></div>
          <div className="brand">
            <h3>BeespokeBytes</h3>
          </div>
        </div>

        <ul className="nav-links">
          <li>HOME</li>
          <li>ABOUT US</li>
          <li>
            SERVICES <span className="dropdown-arrow">▼</span>
          </li>
          <li>CONTACT US</li>
        </ul>
      </nav>

      <div className="hero">
        <div className="hero-left">
          <h1 className="we">WE</h1>
          <button className="get-started">
            Get Started <span>→</span>
          </button>
        </div>

        <div className="hero-right">
          <img src={heroImage} alt="" />
          {/*labels*/}
          <span className="label mobile">MOBILE</span>
          <span className="label web">WEB</span>
          <span className="label desktop">DESKTOP</span>
          <span className="label tablet">TABLET</span>
        </div>
      </div>

      <section className="about">
        <div className="about-left">
          <img src={aboutImg} alt="About Us" />
        </div>

        <div className="about-right">
          <p className="section-subtitle">About Us</p>
          <h2 className="getStarted">Get Started With Beespoke Bytes</h2>
          <p className="section-desc">
            {" "}
            At Beespo​ke Bytes, we don't just build software, we craft tailored
            digital solutions that align with your vision. From websites to
            mobile and desktop applications, our team of passionate developers
            and designers is here to transform your ideas into impactful
            experiences.
          </p>
          <button className="learn-more">
            Learn More <span>→</span>
          </button>
        </div>
      </section>

      <section className="services">
        <p className="section-subtitle">Our Services</p>
        <h2 className="section-title">What We Can Do For You</h2>

        <div className="services-container">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <span className="service-id">{service.id}</span>
              <h3 className="service-title">
                <span className="service-icon">{service.icon}</span>
                {service.title}
              </h3>
              <p className="service-desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="cta-section">
        {/* Small Heading */}
        <h3 className="cta-subtitle">
          READY TO BUILD SOMETHING BRILLIANT?
        </h3>

        {/* Main Heading */}
        <h1 className="cta-main-title">
          <span className="cta-word">LET'S</span>
          <span className="cta-word">WORK</span>
        </h1>

        <h1 className="cta-main-title cta-together">TOGETHER</h1>
      </div>

      <footer className="footer">
        <div className="footer-main">
          {/* Left Column - Brand, Social, Address 1 */}
          <div className="footer-left">
            <h3 className="footer-brand">BeespokeBytes</h3>
            <div className="social-icons">
              <FaFacebook className="social-icon" />
              <FaTwitter className="social-icon" />
              <FaInstagram className="social-icon" />
              <FaLinkedin className="social-icon" />
            </div>
            <div className="address-item">
              <h4 className="address-heading">Address 1</h4>
              <p className="address-text">
                Shop No. 01, Vrindavan Dham, Murdha Village, Nr. Ketki Niwas,
                Uttan Road, Bhayander (W), Mira-Bhayandar(Municipal
                Corporation), Thane, Thane, 401101
              </p>
            </div>
          </div>

          {/* Center Column - Quick Links */}
          <div className="footer-center">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Right Column - Services, Address 2, Email */}
          <div className="footer-right">
            <div className="services-section">
              <h3 className="footer-heading">Services</h3>
              <ul className="footer-links">
                <li><a href="#website">Website Development</a></li>
                <li><a href="#desktop">Desktop Application</a></li>
                <li><a href="#mobile">Mobile App</a></li>
                <li><a href="#tablet">Tablet Application</a></li>
              </ul>
            </div>
            
            <div className="address-email-section">
              <div className="address-item">
                <h4 className="address-heading">Address 2</h4>
                <p className="address-text">
                  Plot No. 71, Unit No. 104, Sector-19C, Vashi, Thane(E), Navi
                  Mumbai(M Corp.), 400703
                </p>
              </div>
              
              <div className="email-subscription">
                <div className="email-input-container">
                  <input type="email" placeholder="Enter your Email" className="email-input" />
                  <img src={arrow} alt="Send" className="send-icon" />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="copyright">
          © {new Date().getFullYear()} YourBrand. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default App;
