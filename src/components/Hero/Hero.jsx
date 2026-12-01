
import { hero } from "../../assets";
import "./Hero.scss";

const hideBroken = (e) => {
  e.currentTarget.style.display = "none";
};

export default function Hero() {
  return (
    <section id="home" className="hero">
      <img className="hero__glow hero__glow--1" src={hero.glow1} alt="" aria-hidden="true" />
      <img className="hero__glow hero__glow--2" src={hero.glow2} alt="" aria-hidden="true" />

      <img className="hero__art" src={hero.art} alt="" onError={hideBroken} />

      <div className="hero__content">
        <h1 className="hero__title">{hero.title}</h1>
        <p className="hero__text">{hero.text}</p>

        <div className="hero__buttons">
          <a href="#product" className="hero__btn">
            {hero.primaryButton}
          </a>
          <a href="#menu" className="hero__btn hero__btn--ghost">
            {hero.secondaryButton}
          </a>
        </div>
      </div>

      <div className="hero__card">
        <img src={hero.cup} alt="" onError={hideBroken} />
        
      </div>
    </section>
  );
}
