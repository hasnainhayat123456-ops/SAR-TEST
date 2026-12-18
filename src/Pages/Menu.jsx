
import { useState } from "react";

const foods = [
  {
    id: 1,
    name: "Classic Beef Burger",
    category: "Burger",
    price: 1250,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
    description: "Juicy beef patty with fresh vegetables and cheese."
  },
  {
    id: 2,
    name: "Italian Cheese Pizza",
    category: "Pizza",
    price: 1800,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900",
    description: "Freshly baked pizza with mozzarella and herbs."
  },
  {
    id: 3,
    name: "Creamy Alfredo Pasta",
    category: "Pasta",
    price: 1450,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
    description: "Delicious creamy pasta with parmesan cheese."
  },
  {
    id: 4,
    name: "Grilled Chicken",
    category: "Special",
    price: 2200,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=900",
    description: "Perfectly grilled chicken with special spices."
  },
  {
    id: 5,
    name: "Fresh Strawberry Drink",
    category: "Drinks",
    price: 550,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=900",
    description: "Refreshing strawberry drink made fresh."
  },
  {
    id: 6,
    name: "Cheese Pizza",
    category: "Pizza",
    price: 1650,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
    description: "Loaded with premium cheese and fresh toppings."
  },
  {
    id: 7,
    name: "Double Beef Burger",
    category: "Burger",
    price: 1550,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=900",
    description: "Double beef patty with signature sauce."
  },
  {
    id: 8,
    name: "Special Pasta",
    category: "Pasta",
    price: 1600,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900",
    description: "Chef's special pasta with rich flavours."
  }
];

function Menu() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = [
    "All", "Pizza", "Burger", "Pasta", "Drinks", "Special"
  ];

  const filteredFoods = category === "All"
    ? foods
    : foods.filter(food => food.category === category);

  const addToCart = (food) => {
    setCart(prev => [...prev, food]);
  };

  return (
    <>
      <style>{`
        .sar-menu-section {
          background: #111;
          padding: 75px 0;
        }

        .sar-menu-card {
          background: #1c1c1c;
          border: 1px solid #333;
          border-radius: 18px;
          overflow: hidden;
          height: 100%;
          transition: .35s ease;
        }

        .sar-menu-card:hover {
          transform: translateY(-8px);
          border-color: #d6a84b;
          box-shadow: 0 15px 35px rgba(0,0,0,.4);
        }

        .sar-menu-img {
          height: 260px;
          position: relative;
          overflow: hidden;
        }

        .sar-menu-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .5s ease;
        }

        .sar-menu-card:hover .sar-menu-img img {
          transform: scale(1.09);
        }

        .sar-food-category {
          position: absolute;
          top: 15px;
          left: 15px;
          background: #d6a84b;
          color: #111;
          padding: 7px 15px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
        }

        .sar-menu-card-body {
          padding: 24px;
        }

        .sar-menu-card-body h4 {
          color: white;
          font-size: 21px;
          font-weight: 700;
          margin: 12px 0;
        }

        .sar-menu-card-body p {
          color: #aaa;
          font-size: 14px;
          line-height: 1.7;
          min-height: 48px;
        }

        .sar-food-rating {
          color: #e7b84d;
          font-weight: 700;
          display: flex;
          gap: 7px;
          align-items: center;
        }

        .sar-food-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-top: 20px;
          padding-top: 17px;
          border-top: 1px solid #383838;
        }

        .sar-food-bottom strong {
          color: #d6a84b;
          font-size: 19px;
        }

        .sar-food-bottom button {
          background: #d6a84b;
          color: #111;
          border: none;
          padding: 10px 18px;
          border-radius: 9px;
          font-weight: 700;
          transition: .3s;
        }

        .sar-food-bottom button:hover {
          background: white;
        }

        .sar-menu-heading h2 {
          color: white;
        }

        .sar-menu-heading p {
          color: #aaa;
        }

        .sar-cart-summary {
          background: #1c1c1c;
          border: 1px solid #393939;
          border-radius: 14px;
          padding: 20px;
          margin: 35px 0 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          color: #d6a84b;
        }

        .sar-menu-filters {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 40px;
        }

        .sar-menu-filters button {
          background: #222;
          color: white;
          border: 1px solid #444;
          border-radius: 30px;
          padding: 11px 24px;
          transition: .3s;
        }

        .sar-menu-filters button.active,
        .sar-menu-filters button:hover {
          background: #d6a84b;
          color: #111;
          border-color: #d6a84b;
        }

        @media(max-width: 576px) {
          .sar-menu-img {
            height: 230px;
          }

          .sar-menu-card-body {
            padding: 19px;
          }
        }
      `}</style>

      {/* Hero */}
      <section className="sar-menu-hero">
        <div className="sar-menu-overlay">
          <p className="sar-subtitle">✦ DISCOVER OUR FLAVOURS ✦</p>
          <h1>OUR <span>MENU</span></h1>
          <p>Exceptional food. Extraordinary taste.</p>
        </div>
      </section>

      {/* Menu */}
      <section className="sar-menu-section">
        <div className="container">

          <div className="sar-menu-heading text-center">
            <p className="sar-subtitle">✦ FRESHLY PREPARED ✦</p>
            <h2 className="display-5 fw-bold">
              EXPLORE OUR <span style={{color:"#d6a84b"}}>SPECIALTIES</span>
            </h2>
            <p>Discover delicious dishes prepared with passion.</p>
          </div>

          {/* Cart */}
          <div className="sar-cart-summary">
            <span>
              <i className="bi bi-bag-check me-2"></i>
              YOUR CART
            </span>

            <strong>{cart.length} Items</strong>

            <strong>
              Rs. {cart.reduce((total, item) => total + item.price, 0).toLocaleString("en-PK")}
            </strong>
          </div>

          {/* Filters */}
          <div className="sar-menu-filters">
            {categories.map(item => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Food Cards */}
          <div className="row g-4">
            {filteredFoods.map(food => (
              <div className="col-md-6 col-lg-4" key={food.id}>
                <div className="sar-menu-card">

                  <div className="sar-menu-img">
                    <img
                      src={food.image}
                      alt={food.name}
                      loading="lazy"
                    />

                    <span className="sar-food-category">
                      {food.category}
                    </span>
                  </div>

                  <div className="sar-menu-card-body">

                    <div className="sar-food-rating">
                      <i className="bi bi-star-fill"></i>
                      {food.rating}
                    </div>

                    <h4>{food.name}</h4>

                    <p>{food.description}</p>

                    <div className="sar-food-bottom">
                      <strong>
                        Rs. {food.price.toLocaleString("en-PK")}
                      </strong>

                      <button onClick={() => addToCart(food)}>
                        <i className="bi bi-plus-lg me-1"></i>
                        Add
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredFoods.length === 0 && (
            <p className="text-center text-white">
              No dishes found.
            </p>
          )}

        </div>
      </section>
    </>
  );
}

export default Menu;
