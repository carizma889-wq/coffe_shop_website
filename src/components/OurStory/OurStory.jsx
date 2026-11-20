import { glows, ourStory } from "../../assets";
import "./OurStory.scss";

export default function OurStory() {
  return (
    <section id="story" className="story section">
      <div className="story__wrap">
        <h2 className="story__title">{ourStory.title}</h2>

        <div className="story__card">
          <span className="story__border" aria-hidden="true" />

          <div className="story__panel">
            <img className="glow story__glow story__glow--1" src={glows.a} alt="" aria-hidden="true" />
            <img className="glow story__glow story__glow--2" src={glows.b} alt="" aria-hidden="true" />

            <div className="story__text">
              <p>{ourStory.text}</p>
              <a href="#story" className="story__more">
                {ourStory.more}
              </a>
            </div>
          </div>

          <img className="story__img" src={ourStory.image} alt="" />
        </div>

        <div className="story__dots" aria-hidden="true">
          <img src={ourStory.dotActive} alt="" />
          <img src={ourStory.dot} alt="" />
          <img src={ourStory.dot} alt="" />
        </div>
      </div>
    </section>
  );
}
