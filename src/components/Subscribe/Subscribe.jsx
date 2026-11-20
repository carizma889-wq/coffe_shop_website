import { useState } from "react";
import { glows, subscribe } from "../../assets";
import "./Subscribe.scss";

export default function Subscribe() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    // TODO: send `email` to your newsletter service
    console.log("Subscribed:", email);
    setDone(true);
    setEmail("");
  };

  return (
    <section id="subscribe" className="subscribe">
      <img className="glow subscribe__glow subscribe__glow--1" src={glows.b} alt="" aria-hidden="true" />
      <img className="glow subscribe__glow subscribe__glow--2" src={glows.a} alt="" aria-hidden="true" />

      <form className="subscribe__form" onSubmit={submit}>
        <p className="subscribe__text">{subscribe.text}</p>

        <label className="subscribe__field">
          <img src={subscribe.icon} alt="" />
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setDone(false);
              setEmail(e.target.value);
            }}
            placeholder={subscribe.placeholder}
            aria-label="Email address"
            required
          />
        </label>

        <button type="submit" className="subscribe__btn">
          {subscribe.button}
        </button>

        {done && (
          <p className="subscribe__ok" role="status">
            You're subscribed, thank you!
          </p>
        )}
      </form>
    </section>
  );
}
