import { popularMenu } from "../../assets";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./PopularMenu.scss";

function MenuList({ items, side }) {
  return (
    <ul className={`menu__list menu__list--${side}`}>
      {items.map((item) => (
        <li key={item.name} className="menu__item" style={{ "--pull": `${item.pull}px` }}>
          <span className="menu__name">{item.name}</span>
          <span className="menu__price">{item.price}</span>
          <img className="menu__line" src={popularMenu.line} alt="" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export default function PopularMenu() {
  return (
    <section id="menu" className="menu section">
      <SectionTitle>{popularMenu.title}</SectionTitle>

      <div className="menu__stage">
        <img className="menu__glow" src={popularMenu.glow} alt="" aria-hidden="true" />

        <MenuList items={popularMenu.left} side="left" />
        <img className="menu__img" src={popularMenu.image} alt="" />
        <MenuList items={popularMenu.right} side="right" />
      </div>

      <a href="#menu" className="menu__link">
        <span>{popularMenu.link}</span>
        <img src={popularMenu.linkIcon} alt="" />
      </a>
    </section>
  );
}
