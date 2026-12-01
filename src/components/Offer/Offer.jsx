import { glows } from "../../assets";
import { useDatas } from "../../hooks/useDatas";
import "./Offer.scss";

export default function Offer() {
  const { items, loading } = useDatas("offer");
  const item = items[0];

  if (loading || !item) return null;

  const { prefix, discount, suffix, button } = item.extra;

  return (
    <section id="offer" className="offer section">
      <div className="offer__wrap">
        <h2 className="offer__title">{item.name}</h2>

        <div className="offer__card">
          <span className="offer__border" aria-hidden="true" />

          <div className="offer__panel">
            <img
              className="glow offer__glow offer__glow--1"
              src={glows.a}
              alt=""
              aria-hidden="true"
            />
            <img
              className="glow offer__glow offer__glow--2"
              src={glows.b}
              alt=""
              aria-hidden="true"
            />

            <div className="offer__body">
              <p className="offer__discount">
                <span>{prefix}</span> <strong>{discount}</strong>{" "}
                <span>{suffix}</span>
              </p>
              <p className="offer__text">{item.text}</p>
              <a href="#product" className="offer__btn">
                {button}
              </a>
            </div>

            <img className="offer__img" src={item.image_url} alt={item.name} />
          </div>
        </div>
      </div>
    </section>
  );
}
