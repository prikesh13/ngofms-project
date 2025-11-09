// import React from "react";
// import Slider from "react-slick";

// // import images from src/assets
// import banner1 from "../components/banner1.jpg";
// import banner2 from "../components/banner2.jpg";
// import banner3 from "../components/banner3.jpg";

// const Home = () => {
//   // Slider settings
//   const settings = {
//     dots: true,
//     infinite: true,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: false,
//     fade: true,
//   };

//   return (
//     <div className="home">
//       {/* --- Sliding Carousel --- */}
//       <div className="carousel-container">
//         <Slider {...settings}>
//           <div><img src={banner1} alt="Education Support" /></div>
//           <div><img src={banner2} alt="Tree Plantation Drive" /></div>
//           <div><img src={banner3} alt="Healthcare Program" /></div>
//         </Slider>
//       </div>

//       {/* --- Past Results / Impact Section --- */}
//       <section className="results">
//         <h2>🌍 Our Past Achievements</h2>
//         <div className="cards">
//           <div className="card">
//             <h3>📘 Education Drive</h3>
//             <p>Over 120 underprivileged children enrolled in schools under our Education for All initiative.</p>
//           </div>
//           <div className="card">
//             <h3>🌿 Green Earth Project</h3>
//             <p>Planted more than 5,000 trees across 12 districts contributing to SDG 13 – Climate Action.</p>
//           </div>
//           <div className="card">
//             <h3>💊 Health & Hygiene</h3>
//             <p>Organized 15 free medical camps benefiting 2,000+ families in rural areas.</p>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;
import React from "react";
import Slider from "react-slick";
import banner1 from "../components/banner1.jpg";
import banner2 from "../components/banner2.jpg";
import banner3 from "../components/banner3.jpg";

const Home = () => {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    fade: true,
    arrows: false,
  };

  return (
    <div className="home">
      {/* 🌈 Hero Section with Slider */}
      <div className="hero-section">
        <Slider {...sliderSettings}>
          <div>
            <img src={banner1} alt="Empowering Lives" className="hero-image" />
            <div className="overlay">
              <h1>Together We Create Change</h1>
              <p>
                NGOFMS enables transparent, secure, and real-time management of donations
                to make every contribution count.
              </p>
              <a href="/donate" className="cta-btn">Donate Now</a>
            </div>
          </div>

          <div>
            <img src={banner2} alt="Transparency in Action" className="hero-image" />
            <div className="overlay">
              <h1>Track Every Rupee</h1>
              <p>
                With blockchain-powered transparency, NGOFMS ensures your donations reach
                the right cause and reflect real impact.
              </p>
              <a href="/impact" className="cta-btn">View Impacts</a>
            </div>
          </div>

          <div>
            <img src={banner3} alt="Community Impact" className="hero-image" />
            <div className="overlay">
              <h1>Building a Better Tomorrow</h1>
              <p>
                Empowering NGOs with technology to manage funds, track impact, and align
                efforts with UN Sustainable Development Goals (SDGs).
              </p>
              <a href="/dashboard" className="cta-btn">Visit Dashboard</a>
            </div>
          </div>
        </Slider>
      </div>

      {/* 💖 About Section */}
      <section className="about">
        <h2>About NGOFMS</h2>
        <p>
          NGOFMS (NGO Financial Management System) is a digital platform built to empower
          NGOs with tools for donation tracking, expense management, and transparent
          reporting. Donors can view the direct impact of their contributions, while
          organizations can efficiently manage resources and generate reports.
        </p>
      </section>

      {/* 📦 Features Section */}
      <section className="features">
        <h2>Key Features</h2>
        <div className="feature-grid">
          <div className="feature">
            <i className="fa fa-hand-holding-heart"></i>
            <h3>Transparent Donations</h3>
            <p>Every donation is recorded and traceable using blockchain technology.</p>
          </div>

          <div className="feature">
            <i className="fa fa-chart-line"></i>
            <h3>Impact Tracking</h3>
            <p>Monitor how each contribution supports real-world projects and causes.</p>
          </div>

          <div className="feature">
            <i className="fa fa-lock"></i>
            <h3>Secure Transactions</h3>
            <p>Advanced 2FA and encrypted database ensure donor data safety.</p>
          </div>

          <div className="feature">
            <i className="fa fa-file-alt"></i>
            <h3>Automated Reports</h3>
            <p>Generate audit-ready financial and impact reports effortlessly.</p>
          </div>
        </div>
      </section>

      {/* 🌍 Call to Action */}
      <section className="call-to-action">
        <h2>Join Hands with NGOFMS</h2>
        <p>
          Let’s create a world where every donation leads to measurable change.
          Be part of our mission for transparency and impact.
        </p>
        <a href="/donate" className="cta-btn large">Contribute Now</a>
      </section>
    </div>
  );
};

export default Home;
