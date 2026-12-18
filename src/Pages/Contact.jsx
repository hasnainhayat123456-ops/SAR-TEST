
import React from "react";

function Contact() {
  return (
    <>
      <style>{`
        .restaurant-contact {
          background: #111;
          color: #fff;
          min-height: 100vh;
          padding: 65px 0;
          width: 100%;
          overflow: hidden;
        }

        .restaurant-contact * {
          box-sizing: border-box;
        }

        .restaurant-contact .contact-label {
          color: #d6a84b;
          letter-spacing: 4px;
          font-size: 13px;
          font-weight: 700;
        }

        .restaurant-contact .contact-heading {
          font-size: clamp(38px, 5vw, 60px);
          font-weight: 800;
        }

        .restaurant-contact .contact-info-card {
          background: #1c1c1c;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 22px;
          margin-bottom: 16px;
          transition: .3s ease;
        }

        .restaurant-contact .contact-info-card:hover {
          transform: translateY(-5px);
          border-color: #d6a84b;
        }

        .restaurant-contact .contact-icon {
          width: 50px;
          height: 50px;
          background: rgba(214,168,75,.12);
          color: #d6a84b;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          border-radius: 12px;
          margin-bottom: 15px;
        }

        .restaurant-contact .contact-form {
          background: #1c1c1c;
          border: 1px solid #333;
          border-radius: 20px;
          padding: 35px;
          height: 100%;
        }

        .restaurant-contact .form-control {
          background: #111;
          color: white;
          border: 1px solid #444;
          border-radius: 10px;
          padding: 14px;
          width: 100%;
        }

        .restaurant-contact .form-control:focus {
          background: #111;
          color: white;
          border-color: #d6a84b;
          box-shadow: 0 0 0 3px rgba(214,168,75,.12);
        }

        .restaurant-contact .form-control::placeholder {
          color: #888;
        }

        .restaurant-contact .form-label {
          color: #eee;
          font-weight: 500;
        }

        .restaurant-contact .contact-btn {
          background: #d6a84b;
          color: #111;
          border: none;
          padding: 14px 28px;
          border-radius: 10px;
          font-weight: 700;
          transition: .3s;
        }

        .restaurant-contact .contact-btn:hover {
          background: #fff;
          transform: translateY(-3px);
        }

        .restaurant-contact .contact-hours {
          background: linear-gradient(135deg,#292319,#171717);
          border: 1px solid #554323;
          border-radius: 16px;
          padding: 22px;
        }

        @media(max-width: 767px) {
          .restaurant-contact {
            padding: 45px 0;
          }

          .restaurant-contact .contact-form {
            padding: 22px;
          }
        }
      `}</style>

      <section className="restaurant-contact">
        <div className="container">

          {/* Heading */}
          <div className="text-center mb-5">
            <span className="contact-label">
              WE ARE HERE FOR YOU
            </span>

            <h1 className="contact-heading mt-3">
              Contact <span style={{color:"#d6a84b"}}>Us</span>
            </h1>

            <p className="text-secondary mt-3">
              Have questions or want to make a reservation?
              We'd love to hear from you.
            </p>
          </div>

          {/* Main Content */}
          <div className="row g-4 align-items-stretch">

            {/* Left Side */}
            <div className="col-lg-5">
              <h3 className="fw-bold mb-4">
                Get In <span style={{color:"#d6a84b"}}>Touch</span>
              </h3>

              <div className="contact-info-card">
                <div className="contact-icon">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <h5 className="fw-bold">Our Location</h5>
                <p className="text-secondary mb-0">
                  Karachi, Pakistan
                </p>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <h5 className="fw-bold">Phone Number</h5>
                <p className="text-secondary mb-0">
                  +92 300 1234567
                </p>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <h5 className="fw-bold">Email Address</h5>
                <p className="text-secondary mb-0">
                  info@restaurant.com
                </p>
              </div>

              <div className="contact-hours mt-4">
                <h5 className="fw-bold mb-3">
                  <i className="bi bi-clock-fill me-2"
                    style={{color:"#d6a84b"}}></i>
                  Opening Hours
                </h5>

                <div className="d-flex justify-content-between flex-wrap gap-2">
                  <span className="text-secondary">
                    Monday - Sunday
                  </span>
                  <span style={{color:"#d6a84b"}}>
                    12 PM - 11 PM
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="col-lg-7">
              <div className="contact-form">

                <h3 className="fw-bold mb-2">
                  Send Us A{" "}
                  <span style={{color:"#d6a84b"}}>
                    Message
                  </span>
                </h3>

                <p className="text-secondary mb-4">
                  Fill out the form below and we'll get back to you.
                </p>

                <form onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! Your message has been submitted.");
                  e.target.reset();
                }}>

                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label">Your Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter your name"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Your Email</label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Enter your email"
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label">Subject</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter subject"
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label">Your Message</label>
                      <textarea
                        className="form-control"
                        rows="6"
                        placeholder="Write your message here..."
                        required
                      ></textarea>
                    </div>

                    <div className="col-12 mt-4">
                      <button type="submit" className="contact-btn">
                        Send Message
                        <i className="bi bi-send-fill ms-2"></i>
                      </button>
                    </div>

                  </div>
                </form>
              </div>
            </div>

          </div>

          <div className="text-center mt-5 pt-4">
            <h3 className="fw-bold">
              We Can't Wait To{" "}
              <span style={{color:"#d6a84b"}}>
                Serve You!
              </span>
            </h3>
            <p className="text-secondary">
              Delicious food and unforgettable experiences await you.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}

export default Contact;
