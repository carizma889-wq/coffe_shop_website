import { useState } from "react";
import { recommended } from "../../assets";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./Recommended.scss";

export default function Recommended() {
  const [start, setStart] = useState(0);
  const { products } = recommended;

  // rotate the list so the arrows move the cards
  const shift = (dir) => setStart((s) => (s + dir + products.length) % products.length);
  const visible = products.map((_, i) => products[(start + i) % products.length]);

  return (
    <section id="product" className="recommended section">
      <SectionTitle>{recommended.title}</SectionTitle>

      <div className="recommended__track">
        {visible.map((p) => (
          <article key={p.name} className="product">
            <button className="product__info" aria-label={`About ${p.name}`}>
              <img src={recommended.infoIcon} alt="" />
            </button>

            <img className="product__img" src={p.image} alt={`${p.name} coffee bag`} />

            <button className="product__cart" aria-label={`Add ${p.name} to cart`}>
              <img src={recommended.cartIcon} alt="" />
            </button>

            <footer className="product__bar">
              <span>{p.name}</span>
              <img src={recommended.divider} alt="" />
              <span>{p.roast}</span>
            </footer>
          </article>
        ))}
      </div>

      <div className="recommended__arrows">
        <button onClick={() => shift(-1)} aria-label="Previous">
          <img className="is-flipped" src={recommended.prevArrow} alt="" />
        </button>
        <button onClick={() => shift(1)} aria-label="Next">
          <img src={recommended.nextArrow} alt="" />
        </button>
      </div>
    </section>
  );
}
