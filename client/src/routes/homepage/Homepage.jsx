import { Link } from "react-router-dom";
import "./homepage.css";
import { TypeAnimation } from "react-type-animation";
import { useState } from "react";

const Homepage = () => {
  const [typingStatus, setTypingStatus] = useState("human1");
  const [showPanel, setShowPanel] = useState(null); // "terms" or "about" or null

  const handleClosePanel = () => {
    setShowPanel(null);
  };

  return (
    <div className="homepage">
      <img src="/orbital.png" alt="" className="orbital" />
      <div className="left">
        <h1>CANCER AI</h1>
        <h2>Together, we fight for hope.</h2>
        <h3>
          Let’s stand strong, raise awareness, and bring hope.
          Together, we can make a difference in the fight against cancer.
        </h3>
        <Link to="/dashboard">Get Started</Link>
      </div>
      <div className="right">
        <div className="imgContainer">
          <div className="bgContainer">
            <div className="bg"></div>
          </div>
          <img src="/bot.png" alt="" className="bot" />
          <div className="chat">
            <img
              src={
                typingStatus === "human1"
                  ? "/human1.jpeg"
                  : typingStatus === "human2"
                  ? "/human2.jpeg"
                  : "bot.png"
              }
              alt=""
            />
            <TypeAnimation
              sequence={[
                "Human:Together, we raise awareness and stand against cancer",
                2000,
                () => {
                  setTypingStatus("bot");
                },
                "Bot:Simply upload an image to get insights",
                2000,
                () => {
                  setTypingStatus("human2");
                },
                "Human2:We believe in making a difference through awareness",
                2000,
                () => {
                  setTypingStatus("bot");
                },
                "Bot:Your support can save lives—upload a picture",
                2000,
                () => {
                  setTypingStatus("human1");
                },
              ]}
              wrapper="span"
              repeat={Infinity}
              cursor={true}
              omitDeletionAnimation={true}
            />
          </div>
        </div>
      </div>
      <div className="terms">
        <img src="/logo.png" alt="" />
        <div className="links">
          <span onClick={() => setShowPanel("terms")} className="clickable">
            Terms of Service
          </span>
          <span>|</span>
          <span onClick={() => setShowPanel("about")} className="clickable">
            About Us
          </span>
        </div>
      </div>

      {showPanel === "terms" && (
        <div className="panel">
          <button className="close-btn" onClick={handleClosePanel}>X</button>
          <div className="panel-content terms-page">
            <h1 style={{ color: '#5e0f34d3' }}>Terms and Conditions</h1>
            <section className="terms-section">
              <h2>Acceptance of Terms</h2>
              <p>By using our platform, you agree to abide by these terms. If you do not agree, please discontinue use of the service.</p>
            </section>
            <section className="terms-section">
              <h2>Usage Restrictions</h2>
              <p>Users must not engage in harmful, unlawful, or abusive activities on our platform. Violations may lead to suspension or termination of access.</p>
            </section>
            <section className="terms-section">
              <h2>Intellectual Property</h2>
              <p>All content and features are owned by us or our licensors. You may not reproduce, modify, or distribute any content without explicit permission.</p>
            </section>
            <section className="terms-section">
              <h2>Limitation of Liability</h2>
              <p>We are not liable for any direct, indirect, or consequential damages arising from the use of our service. Our service is provided "as is" without warranties of any kind.</p>
            </section>
            <section className="terms-section">
              <h2>Governing Law</h2>
              <p>These terms are governed by applicable laws. Disputes shall be resolved in the jurisdiction where our headquarters is located.</p>
            </section>
          </div>
        </div>
      )}

{showPanel === "about" && (
  <div className="panel">
    <button className="close-btn" onClick={handleClosePanel}>X</button>
    <div className="panel-content about-page">
      <h1 style={{ color: '#5e0f34d3' }}>About Us</h1>
      
      <section className="about-section">
        <h2>Our Mission</h2>
        <p>Our mission is to harness the power of AI to support early detection, awareness, and understanding of skin cancer. We are committed to providing a platform that empowers users with crucial information, potentially guiding them towards early medical consultation and proactive health measures.</p>
      </section>
      
      <section className="about-section">
        <h2>How It Works</h2>
        <p>Our platform allows users to upload images of skin lesions, spots, or areas of concern. Through advanced machine learning, each image is analyzed based on patterns commonly associated with different forms of skin cancer, offering users an initial prediction they can use to discuss further with a healthcare provider.</p>
      </section>
      
      <section className="about-section">
        <h2>Advanced AI and Image Analysis</h2>
        <p>Our API, built on technology similar to Google Gemini, offers users deeper insights and detailed analyses. By leveraging ImageIO, the system can interpret and explain key features in uploaded images, providing a rich description of observed characteristics. This powerful AI analysis enhances our platform’s accuracy, accessibility, and usefulness.</p>
      </section>
      
      <section className="about-section">
        <h2>Empowering Users with Knowledge</h2>
        <p>Beyond predictions, our platform provides educational resources to help users understand the basics of skin cancer and the importance of early detection. By increasing awareness, we aim to empower individuals to make proactive health decisions and engage in preventative care.</p>
      </section>
      
      <section className="about-section">
        <h2>Commitment to Innovation and Accessibility</h2>
        <p>We strive to make advanced healthcare insights accessible to all. Our platform uses state-of-the-art technology while ensuring simplicity and ease of use. By bridging the gap between AI advancements and public health, we’re working to support individuals worldwide in staying informed and prepared in their health journeys.</p>
      </section>
      
      <section className="about-section">
        <h2>Data Privacy and Security</h2>
        <p>Your privacy is our priority. All user data is securely processed and stored, adhering to stringent privacy standards. We are committed to safeguarding your information while providing valuable insights into health and wellness.</p>
      </section>
    </div>
  </div>
)}

    </div>
  );
};

export default Homepage;
