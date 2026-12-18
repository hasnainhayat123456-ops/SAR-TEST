
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      {/* About Hero */}
      <section className="sar-about-hero">
        <div className="sar-about-overlay">
          <div className="container text-center">
            <p className="sar-subtitle">✦ THE STORY BEHIND SAR TEST ✦</p>
            <h1>OUR <span>STORY</span></h1>
            <p>More than food, it's an experience.</p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="sar-story-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="sar-story-image">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000"
                  alt="Luxury restaurant dining"
                />
                <div className="sar-image-tag">
                  EST. 2020
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <p className="sar-subtitle">✦ WELCOME TO SAR TEST ✦</p>
              <h2 className="sar-story-heading">
                PASSION FOR FOOD.
                <span> LOVE FOR PEOPLE.</span>
              </h2>

              <p className="sar-story-text">
                At SAR TEST, we believe dining is more than just
                enjoying a meal. It is about creating memories,
                celebrating moments and bringing people together.
              </p>

              <p className="sar-story-text">
                Every dish is prepared with carefully selected
                ingredients, creativity and passion. Our goal is
                to deliver an unforgettable dining experience
                with exceptional hospitality.
              </p>

              <Link to="/menu" className="sar-gold-btn">
                EXPLORE OUR MENU
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="sar-experience-section">
        <div className="container">
          <div className="text-center mb-5">
            <p className="sar-subtitle">✦ WHY CHOOSE US ✦</p>
            <h2 className="sar-section-heading">
              THE ART OF <span>FINE DINING</span>
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="sar-experience-card">
                <i className="bi bi-award"></i>
                <h4>Premium Quality</h4>
                <p>
                  We use carefully selected ingredients
                  to deliver exceptional taste.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="sar-experience-card">
                <i className="bi bi-fire"></i>
                <h4>Expert Chefs</h4>
                <p>
                  Our chefs combine creativity and
                  passion in every single dish.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="sar-experience-card">
                <i className="bi bi-stars"></i>
                <h4>Luxury Experience</h4>
                <p>
                  Enjoy a beautiful atmosphere with
                  outstanding hospitality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="sar-chef-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <p className="sar-subtitle">✦ CRAFTED WITH PASSION ✦</p>
              <h2 className="sar-story-heading">
                EVERY DISH HAS
                <span> A STORY TO TELL.</span>
              </h2>
              <p className="sar-story-text">
                Behind every unforgettable flavour is a passion
                for perfection. Our kitchen brings together
                quality ingredients, creative ideas and
                dedication to make every meal special.
              </p>
              <Link to="/contact" className="sar-outline-btn">
                CONTACT US
              </Link>
            </div>

            <div className="col-lg-6">
              <img
                className="sar-chef-image"
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1000"
                alt="Professional chef"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
