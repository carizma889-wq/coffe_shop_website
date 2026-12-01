import { useState } from "react";
import { glows, reserve } from "../../assets";
import SectionTitle from "../SectionTitle/SectionTitle";
import { useDatas } from "../../hooks/useDatas";
import "./ReserveTable.scss";

const initialForm = {
  date: "",
  time: "",
  guest: "",
  name: "",
  phone: "",
  email: "",
};

// text inputs that turn into native pickers when focused (keeps the placeholder look)
const pickerProps = (type) => ({
  type: "text",
  onFocus: (e) => (e.target.type = type),
  onBlur: (e) => {
    if (!e.target.value) e.target.type = "text";
  },
});

export default function ReserveTable() {
  const { items } = useDatas("reserve");
  const reserveItem = items[0];
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);

  const update = (e) => {
    setSent(false);
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const submit = (e) => {
    e.preventDefault();
    // TODO: send `form` to your backend / email service
    console.log("Reservation:", form);
    setSent(true);
    setForm(initialForm);
  };

  const { icons, placeholders } = reserve;

  return (
    <section id="reserve" className="reserve">
      <SectionTitle className="reserve__title">{reserve.title}</SectionTitle>

      <div className="reserve__band">
        <img
          className="glow reserve__glow reserve__glow--1"
          src={glows.a}
          alt=""
          aria-hidden="true"
        />
        <img
          className="glow reserve__glow reserve__glow--2"
          src={glows.b}
          alt=""
          aria-hidden="true"
        />

        <div className="reserve__inner">
          {reserveItem && (
            <img className="reserve__img" src={reserveItem.image_url} alt="" />
          )}
          <form className="reserve__form" onSubmit={submit}>
            <label className="field">
              <img src={icons.date} alt="" />
              <input
                name="date"
                value={form.date}
                onChange={update}
                placeholder={placeholders.date}
                aria-label="Date"
                required
                {...pickerProps("date")}
              />
            </label>

            <div className="reserve__row">
              <label className="field">
                <img src={icons.time} alt="" />
                <input
                  name="time"
                  value={form.time}
                  onChange={update}
                  placeholder={placeholders.time}
                  aria-label="Time"
                  required
                  {...pickerProps("time")}
                />
              </label>

              <label className="field field--select">
                <img src={icons.guest} alt="" />
                <select
                  name="guest"
                  value={form.guest}
                  onChange={update}
                  aria-label="Guests"
                  required
                >
                  <option value="" disabled>
                    {placeholders.guest}
                  </option>
                  {reserve.guests.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                <img className="field__arrow" src={icons.arrow} alt="" />
              </label>
            </div>

            <label className="field">
              <img src={icons.name} alt="" />
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={update}
                placeholder={placeholders.name}
                aria-label="Your name"
                required
              />
            </label>

            <label className="field">
              <img src={icons.phone} alt="" />
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={update}
                placeholder={placeholders.phone}
                aria-label="Your phone"
                required
              />
            </label>

            <div className="reserve__row reserve__row--last">
              <label className="field">
                <img src={icons.email} alt="" />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={update}
                  placeholder={placeholders.email}
                  aria-label="Your email"
                  required
                />
              </label>

              <button type="submit" className="reserve__btn">
                {reserve.button}
              </button>
            </div>

            {sent && (
              <p className="reserve__ok" role="status">
                Thank you! Your table request was received.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
