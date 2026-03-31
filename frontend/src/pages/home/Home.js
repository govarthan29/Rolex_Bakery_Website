import React, { useEffect, useRef } from "react";
import "./Home.css";

const Home = () => {
  const formRef = useRef(null);
  const msgRef = useRef(null);

  useEffect(() => {
    // Scroll reveal animations (no library)
    const els = document.querySelectorAll("[data-reveal]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // ✅ Contact form submit (NO backend change)
  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    const formMessage = msgRef.current;

    const inputs = form.querySelectorAll("input[required], textarea[required]");
    for (let input of inputs) {
      if (!input.value.trim()) {
        formMessage.innerText = "Please fill all required fields.";
        formMessage.className = "formMessage error";
        formMessage.style.display = "block";
        return;
      }
    }

    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/meokwejl", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        formMessage.innerText = "Message sent successfully!";
        formMessage.className = "formMessage success";
        formMessage.style.display = "block";
        form.reset();
      } else {
        throw new Error("Form submission failed");
      }
    } catch (err) {
      console.error(err);
      formMessage.innerText = "Error sending message. Try again.";
      formMessage.className = "formMessage error";
      formMessage.style.display = "block";
    }
  };

  return (
    <>
      {/* HERO */}
      <header className="hero" id="home">
        <nav className="nav">
          <a className="brand" href="/">
            <img
              src="/img/image/logo.png"
              alt="Rolex Cakes & Bakery"
              className="brandLogo"
            />

            {/* Same line bakery name */}
            <div className="brandText">
              <span className="brandTitle">Rolex Cakes & Bakery</span>
            </div>
          </a>

          <div className="navLinks">
            <a href="#home">Home</a>
            <a href="/store">Shop</a>
            <a href="/userProfile">Profile</a>
            <a href="/ChatBot">Assistant</a>
          </div>

          <div className="navActions">
            <a className="btn btnGhost" href="/cart">
              Cart
            </a>
            <a className="btn btnPrimary" href="/login">
              Login
            </a>
          </div>
        </nav>

        {/* ✅ 1/3 text + 2/3 visible image */}
        <div className="heroGrid">
          <div className="heroLeft" data-reveal>
            <div className="pillTop">FRESH • HANDMADE • DELIVERED</div>

            <h1 className="heroTitle">
              Cakes & Pastries <br />
              <span className="accent">for every moment</span>
            </h1>

            <p className="heroPara">
              Crafted fresh daily with premium ingredients. Order cakes,
              pastries, and gift boxes with a smooth online experience.
            </p>

            <div className="heroCtas">
              <a href="/store" className="btn btnPrimary">
                Browse Menu
              </a>
              <a href="#about" className="btn btnGhost">
                About Us
              </a>
            </div>

            <div className="miniStats">
              <div className="miniStat">
                <div className="miniNum">4.9★</div>
                <div className="miniTxt">Customer rating</div>
              </div>
              <div className="miniStat">
                <div className="miniNum">1–2</div>
                <div className="miniTxt">Day delivery</div>
              </div>
              <div className="miniStat">
                <div className="miniNum">100%</div>
                <div className="miniTxt">Fresh daily</div>
              </div>
            </div>
          </div>

          <div className="heroVisual imgMove" data-reveal>
            <div className="imgFrame">
              <img src="/img/image/homebg.jpg" alt="Rolex Bakery" />
            </div>
          </div>
        </div>
      </header>

      {/* OFFERS */}
      <section className="section" id="offers">
        <div className="sectionHead" data-reveal>
          <h2>Offers</h2>
          <p>Handpicked promos to make your day sweeter.</p>
        </div>

        <div className="grid3">
          <div className="card" data-reveal>
            <span className="cardBadge">Bundle</span>
            <h3>Celebration Pack</h3>
            <p>1 cake + 2 dessert cups + fast delivery</p>
            <div className="rowBetween">
              <b>Rs. 6,000</b>
              <a className="btn btnPrimary small" href="/store">
                Get deal
              </a>
            </div>
          </div>

          <div className="card" data-reveal>
            <span className="cardBadge soft">10% OFF</span>
            <h3>Weekend Discount</h3>
            <p>Selected cakes and pastries. Limited time.</p>
            <div className="rowBetween">
              <b>From Rs. 2,000</b>
              <a className="btn btnPrimary small" href="/store">
                Explore
              </a>
            </div>
          </div>

          <div className="card" data-reveal>
            <span className="cardBadge">Delivery</span>
            <h3>Free Delivery Day</h3>
            <p>Applies to selected items for today only.</p>
            <div className="rowBetween">
              <b>Limited</b>
              <a className="btn btnPrimary small" href="/store">
                Order
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section alt" id="categories">
        <div className="sectionHead" data-reveal>
          <h2>Quick Categories</h2>
          <p>Jump to your favourites.</p>
        </div>

        <div className="chips" data-reveal>
          <button
            className="chip"
            onClick={() => (window.location.href = "/store?category=Cakes")}
          >
            Cakes
          </button>
          <button
            className="chip"
            onClick={() => (window.location.href = "/store?category=Pastries")}
          >
            Pastries
          </button>
          <button
            className="chip"
            onClick={() => (window.location.href = "/store?category=Breads")}
          >
            Breads
          </button>
          <button
            className="chip"
            onClick={() => (window.location.href = "/store?category=Cookies")}
          >
            Cookies
          </button>
          <button
            className="chip"
            onClick={() => (window.location.href = "/store?category=Gift Boxes")}
          >
            Gift Boxes
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="split">
          <div className="media" data-reveal>
            <div className="mediaFrame">
              <img src="/img/image/about.jpg" alt="About Rolex Bakery" />
            </div>
          </div>

          <div className="copy" data-reveal>
            <h2>About Rolex</h2>
            <p className="lead">
              We’re a modern bakery with classic flavours — crafted fresh daily
              using quality ingredients.
            </p>

            <div className="featureList">
              <div className="featureItem">
                <span className="dot" />
                <div>
                  <h4>Fresh every day</h4>
                  <p>Prepared daily with consistent quality.</p>
                </div>
              </div>
              <div className="featureItem">
                <span className="dot" />
                <div>
                  <h4>Easy ordering</h4>
                  <p>Browse, add to cart and checkout quickly.</p>
                </div>
              </div>
              <div className="featureItem">
                <span className="dot" />
                <div>
                  <h4>Custom cakes</h4>
                  <p>Tell your theme — we’ll design it.</p>
                </div>
              </div>
            </div>

            <div className="row">
              <a className="btn btnPrimary" href="/store">
                Shop Now
              </a>
              <a className="btn btnGhost" href="#contact">
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section alt" id="contact">
        <div className="split">
          <div className="copy" data-reveal>
            <h2>Contact</h2>
            <p className="lead">
              Need a custom cake? Send a message — we’ll reply soon.
            </p>
          </div>

          <form
            className="form"
            ref={formRef}
            onSubmit={handleSubmit}
            data-reveal
          >
            <h3>Send Message</h3>
            <div ref={msgRef} className="formMessage" />
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <input
              type="tel"
              name="number"
              placeholder="Your Phone Number"
              pattern="[0-9]{10}"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              required
            />
            <button type="submit" className="btn btnPrimary">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Home;