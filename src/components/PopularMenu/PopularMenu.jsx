import { popularMenu } from "../../assets";
import { useDatas } from "../../hooks/useDatas";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./PopularMenu.scss";

function MenuList({ items, side }) {
  return (
    <ul className={`menu__list menu__list--${side}`}>
      {items.map((item) => (
        <li
          key={item.id}
          className="menu__item"
          style={{ "--pull": `${item.extra.pull}px` }}
        >
          <span className="menu__name">{item.name}</span>
          <span className="menu__price">
            ${Number(item.extra.price).toFixed(2)}
          </span>
          <img
            className="menu__line"
            src={popularMenu.line}
            alt=""
            aria-hidden="true"
          />
        </li>
      ))}
    </ul>
  );
}

export default function PopularMenu() {
  const { items: menuItems } = useDatas("menu_item");
  const { items: menuImages } = useDatas("menu_image");
  const menuImage = menuImages[0];

  const left = menuItems.filter((i) => i.extra.side === "left");
  const right = menuItems.filter((i) => i.extra.side === "right");

  return (
    <section id="menu" className="menu section">
      <SectionTitle>{popularMenu.title}</SectionTitle>

      <div className="menu__stage">
        <img
          className="menu__glow"
          src={popularMenu.glow}
          alt=""
          aria-hidden="true"
        />

        <MenuList items={left} side="left" />
        {menuImage && (
          <img className="menu__img" src={menuImage.image_url} alt="" />
        )}
        <MenuList items={right} side="right" />
      </div>

      <a href="#menu" className="menu__link">
        <span>{popularMenu.link}</span>
        <img src={popularMenu.linkIcon} alt="" />
      </a>
    </section>
  );
}
