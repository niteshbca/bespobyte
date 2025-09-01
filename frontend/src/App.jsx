import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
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

      <div
        className="flex flex-col items-center justify-center  text-center py-16 bg-gradient-to-b from-gray-100 to-gray-200
      "
      >
        {/* Small Heading */}
        <h3 className="text-lg font-semibold tracking-wide text-gray-700">
          READY TO BUILD SOMETHING BRILLIANT?
        </h3>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold mt-4 leading-snug">
          <span className="mr-2">LET’S</span>
          <span className="text-black">WORK</span>
        </h1>

        <h1 className="text-5xl md:text-7xl font-bold mt-2">TOGETHER</h1>
      </div>

      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Column 1 - Brand */}

          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              BeespokeBytes
            </h3>
            <div className="flex justify-center md:justify-start space-x-4">
              <img src={socialhandles} alt="" />
            </div>
          </div>

          {/* Column 2 - Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Socials */}
          {/* <div>
            <h2 className="text-xl font-bold text-white">YourBrand</h2>
            <p className="mt-2 text-sm text-gray-400">
              Building something brilliant together.
            </p>
          </div> */}

          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Services</h3>
            <p>Website Development</p>
            <p>Desktop Application</p>
            <p>Mobile App</p>
            <p>Tablet Application</p>
          </div>
        </div>
        <div className="container">
          <div className="address-container">
            <div className="add">
              <h2>Address 1</h2>
              <p>
                Shop No. 01, Vrindavan Dham, Murdha Village, Nr. Ketki Niwas,
                Uttan Road, Bhayander (W), Mira-Bhayandar(Municipal
                Corporation), Thane, Thane, 401101
              </p>
            </div>
            <div className="add">
              <h2>Address 2</h2>
              <p>
                Plot No. 71, Unit No. 104, Sector-19C, Vashi, Thane(E), Navi
                Mumbai(M Corp.), 400703
              </p>
            </div>
            <div className="email-container">
              <div className="emailInput">
                <img src={mail} alt="" className="mail" />
                <p>Enter your Email</p>
                <img src={arrow} alt="" className="arrow" />
              </div>
            </div>
          </div>
          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} YourBrand. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
