import { footer } from "../../assets";
import "./Footer.scss";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer__top">
        <div className="footer__social">
          <span>{footer.socialLabel}</span>
          {footer.social.map((s) => (
            <a key={s.name} href={s.href} aria-label={s.name}>
              <img src={s.icon} alt="" />
            </a>
          ))}
        </div>
      </div>

      <div className="footer__main">
        <div
          className="footer__bg"
          style={{ backgroundImage: `url(${footer.background})` }}
          aria-hidden="true"
        />

        <img className="footer__grinder" src={footer.grinder} alt="" />

        <div className="footer__cols">
          {footer.columns.map((col) => (
            <nav key={col.title} className="footer__col">
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#home">{l}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <ul className="footer__contact">
            {footer.contact.map((c) => (
              <li key={c.text}>
                <img src={c.icon} alt="" />
                {c.href ? <a href={c.href}>{c.text}</a> : <span>{c.text}</span>}
              </li>
            ))}
          </ul>
        </div>

        <p className="footer__copy">
          {footer.copyright.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </div>
    </footer>
  );
}
