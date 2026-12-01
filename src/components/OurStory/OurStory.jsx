import { glows, ourStory } from "../../assets";
import { useDatas } from "../../hooks/useDatas";
import "./OurStory.scss";

export default function OurStory() {
  const { items, loading } = useDatas("about");
  const about = items[0];

  if (loading || !about) return null;

  return (
    <section id="story" className="story section">
      <div className="story__wrap">
        <h2 className="story__title">{about.name}</h2>

        <div className="story__card">
          <span className="story__border" aria-hidden="true" />

          <div className="story__panel">
            <img
              className="glow story__glow story__glow--1"
              src={glows.a}
              alt=""
              aria-hidden="true"
            />
            <img
              className="glow story__glow story__glow--2"
              src={glows.b}
              alt=""
              aria-hidden="true"
            />

            <div className="story__text">
              <p>{about.text}</p>
              <a href="#story" className="story__more">
                {about.extra?.button ?? ourStory.more}
              </a>
            </div>
          </div>

          <img className="story__img" src={about.image_url} alt={about.name} />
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
