
import React from "react";

function Gallery() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
      title: "Italian Pizza",
      category: "SPECIAL PIZZA",
      number: "01"
    },
    {
      url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
      title: "Classic Burger",
      category: "BEST SELLER",
      number: "02"
    },
    {
      url: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900",
      title: "Sweet Desserts",
      category: "DESSERTS",
      number: "03"
    },
    {
      url: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=900",
      title: "Fresh Salad",
      category: "HEALTHY FOOD",
      number: "04"
    },
    {
      url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
      title: "Cheese Pizza",
      category: "CHEF SPECIAL",
      number: "05"
    },
    {
      url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900",
      title: "Grilled Platter",
      category: "BBQ SPECIAL",
      number: "06"
    }
  ];

  return (
    <>
      <style>{`
        .gallery-page {
          background: #111111;
          color: white;
          min-height: 100vh;
        }

        .gallery-heading {
          color: #d6a84b;
          letter-spacing: 5px;
          font-size: 13px;
          font-weight: 700;
        }

        .gallery-card {
          position: relative;
          height: 340px;
          overflow: hidden;
          border-radius: 18px;
          background: #222;
          cursor: pointer;
        }

        .gallery-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .6s ease;
        }

        .gallery-card:hover img {
          transform: scale(1.13);
        }

        .gallery-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 25px;
          background: linear-gradient(
            to top,
            rgba(0,0,0,.95),
            rgba(0,0,0,.05)
          );
          transition: .4s;
        }

        .gallery-card:hover .gallery-overlay {
          background: linear-gradient(
            to top,
            rgba(0,0,0,.98),
            rgba(190,140,40,.15)
          );
        }

        .gallery-category {
          color: #e4b64f;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .gallery-number {
          position: absolute;
          top: 18px;
          left: 20px;
          color: white;
          font-size: 14px;
          font-weight: bold;
          background: rgba(0,0,0,.5);
          padding: 8px 13px;
          border-radius: 20px;
        }

        .gallery-title {
          font-size: 25px;
          font-weight: 700;
          margin-top: 8px;
        }

        .gallery-card:hover .gallery-title {
          color: #e4b64f;
        }

        .gallery-divider {
          width: 65px;
          height: 3px;
          background: #d6a84b;
          margin: 20px auto;
        }

        @media(max-width: 576px) {
          .gallery-card {
            height: 280px;
          }
        }
      `}</style>

      <div className="gallery-page py-5">
        <div className="container">

          <div className="text-center mb-5">
            <span className="gallery-heading">
              A FEAST FOR YOUR EYES
            </span>

            <h1 className="display-3 fw-bold mt-3">
              Our <span style={{ color: "#d6a84b" }}>Gallery</span>
            </h1>

            <div className="gallery-divider"></div>

            <p className="text-secondary mx-auto" style={{ maxWidth: "550px" }}>
              Discover our delicious creations, freshly prepared
              with passion and served with perfection.
            </p>
          </div>

          <div className="row g-4">
            {images.map((item) => (
              <div className="col-md-6 col-lg-4" key={item.number}>
                <div className="gallery-card shadow-lg">
                  <img src={item.url} alt={item.title} />

                  <span className="gallery-number">
                    {item.number}
                  </span>

                  <div className="gallery-overlay">
                    <span className="gallery-category">
                      {item.category}
                    </span>

                    <h3 className="gallery-title mb-0">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5 pt-4">
            <h3 className="fw-bold">
              Good Food. Great <span style={{ color: "#d6a84b" }}>Memories.</span>
            </h3>
            <p className="text-secondary">
              Every dish tells a delicious story.
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Gallery;
