
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="sar-hero">
        <div className="sar-hero-overlay">
          <div className="container">
            <div className="sar-hero-content">

              <p className="sar-subtitle">
                ✦ WELCOME TO SAR TEST ✦
              </p>

              <h1>
                A TASTE OF <br />
                <span>PURE ELEGANCE</span>
              </h1>

              <p className="sar-hero-text">
                Experience extraordinary flavours, crafted with passion
                and served with perfection.
              </p>

              <div className="sar-hero-buttons">
                <Link to="/menu" className="sar-gold-btn">
                  EXPLORE OUR MENU
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>

                <Link to="/about" className="sar-outline-btn">
                  OUR STORY
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      <section className="sar-intro-section">
        <div className="container text-center">
          <p className="sar-subtitle">✦ DISCOVER SAR TEST ✦</p>

          <h2 className="sar-section-heading">
            WHERE EVERY MEAL IS <span>AN EXPERIENCE</span>
          </h2>

          <p className="sar-intro-text">
            From carefully selected ingredients to beautifully presented
            dishes, every detail is designed to make your dining experience
            unforgettable.
          </p>

          <Link to="/about" className="sar-text-link">
            DISCOVER OUR STORY <i className="bi bi-arrow-up-right"></i>
          </Link>
        </div>
      </section>

      <section className="sar-featured-section">
        <div className="container">

          <div className="text-center mb-5">
            <p className="sar-subtitle">✦ OUR SPECIALTIES ✦</p>
            <h2 className="sar-section-heading">
              SIGNATURE <span>DISHES</span>
            </h2>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="sar-food-card">
                <img
                  src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800"
                  alt="Grilled steak"
                />
                <div className="sar-food-info">
                  <h4>Grilled Special</h4>
                  <p>Rich flavours, perfectly grilled.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="sar-food-card">
                <img
                  src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800"
                  alt="Italian pasta"
                />
                <div className="sar-food-info">
                  <h4>Italian Pasta</h4>
                  <p>Authentic taste in every bite.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="sar-food-card">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
                  alt="Gourmet burger"
                />
                <div className="sar-food-info">
                  <h4>Gourmet Burger</h4>
                  <p>Fresh, delicious and unforgettable.</p>
                </div>
              </div>
            </div>

          </div>

          <div className="text-center mt-5">
            <Link to="/menu" className="sar-gold-btn">
              VIEW FULL MENU <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;
