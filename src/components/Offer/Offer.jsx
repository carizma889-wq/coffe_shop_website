import { glows, offer } from "../../assets";
import "./Offer.scss";

export default function Offer() {
  return (
    <section id="offer" className="offer section">
      <div className="offer__wrap">
        <h2 className="offer__title">{offer.title}</h2>

        <div className="offer__card">
          <span className="offer__border" aria-hidden="true" />

          <div className="offer__panel">
            <img className="glow offer__glow offer__glow--1" src={glows.a} alt="" aria-hidden="true" />
            <img className="glow offer__glow offer__glow--2" src={glows.b} alt="" aria-hidden="true" />

            <div className="offer__body">
              <p className="offer__discount">
                <span>{offer.prefix}</span> <strong>{offer.discount}</strong> <span>{offer.suffix}</span>
              </p>
              <p className="offer__text">{offer.text}</p>
              <a href="#product" className="offer__btn">
                {offer.button}
              </a>
            </div>

            <img className="offer__img" src={offer.image} alt="Coffee bags on offer" />
          </div>
        </div>
      </div>
    </section>
  );
}
