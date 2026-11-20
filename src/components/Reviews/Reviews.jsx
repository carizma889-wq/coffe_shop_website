import { useState } from "react";
import { reviews } from "../../assets";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./Reviews.scss";

export default function Reviews() {
  const { items } = reviews;
  const [shift, setShift] = useState(0);

  const move = (dir) => setShift((s) => (s + dir + items.length) % items.length);

  // the middle card (index 2 of 5) is the "active" one
  const list = items.map((_, i) => items[(i + shift) % items.length]);
  const mid = Math.floor(list.length / 2);

  return (
    <section id="reviews" className="reviews section">
      <div className="reviews__wrap">
        <SectionTitle className="reviews__title">{reviews.title}</SectionTitle>

        <div className="reviews__frame">
          <div className="reviews__panel">
            <img className="reviews__bg" src={reviews.background} alt="" aria-hidden="true" />

            <div className="reviews__row">
              {list.map((r, i) => {
                const active = i === mid;
                return (
                  <article key={r.id} className={`review ${active ? "is-active" : ""}`}>
                    <img className="review__avatar" src={r.avatar} alt={r.name || ""} />

                    {active && (
                      <>
                        {(r.name || r.role) && (
                          <p className="review__who">
                            {r.name}
                            <br />
                            {r.role}
                          </p>
                        )}
                        <div className="review__stars">
                          {reviews.stars.map((s, n) => (
                            <img key={n} src={s} alt="" />
                          ))}
                        </div>
                        {r.text && <p className="review__text">{r.text}</p>}
                      </>
                    )}
                  </article>
                );
              })}
            </div>

            <img className="reviews__quote" src={reviews.quote} alt="" aria-hidden="true" />

            <button className="reviews__arrow reviews__arrow--prev" onClick={() => move(-1)} aria-label="Previous review">
              <img src={reviews.prevArrow} alt="" />
            </button>
            <button className="reviews__arrow reviews__arrow--next" onClick={() => move(1)} aria-label="Next review">
              <img src={reviews.nextArrow} alt="" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
