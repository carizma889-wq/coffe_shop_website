import { services } from "../../assets";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./Services.scss";

export default function Services() {
  return (
    <section id="services" className="services section">
      <SectionTitle>{services.title}</SectionTitle>

      <ul className="services__list">
        {services.items.map((item) => (
          <li key={item.label} className="services__item">
            <span className="services__icon">
              <img src={item.icon} alt="" />
            </span>
            <span className="services__label">{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
