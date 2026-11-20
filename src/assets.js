// ============================================================
//  assets.js  —  all the site data (text + image paths).
//  Images live in /public/img and are referenced as "/img/...".
// ============================================================

const img = (name) => `/img/${name}`;

// ---------- Navigation ----------
export const nav = {
  logo: img("logo.png"),
  accountIcon: img("icon-account.svg"),
  cartIcon: img("icon-cart.svg"),
  links: [
    { label: "home", href: "#home" },
    { label: "menu", href: "#menu" },
    { label: "services", href: "#services" },
    { label: "product", href: "#product" },
    { label: "blog", href: "#blog" },
    { label: "contact", href: "#contact" },
  ],
};

// ---------- Hero ----------
export const hero = {
  title: "elza coffee",
  text: "Today's good mood is sponsored by coffee search for your coffee now",
  primaryButton: "shop now",
  // TODO: confirm this label against the "Button 2" frame in Figma (node 12:393)
  secondaryButton: "explore",
  glow1: img("glow-hero-1.svg"),
  glow2: img("glow-hero-2.svg"),
  art: img("hero-art.png"), // export manually from Figma node 12:42
  cup: img("cup.png"),
};

// ---------- Our story ----------
export const glows = {
  a: img("glow-a.svg"),
  b: img("glow-b.svg"),
};

export const ourStory = {
  title: "our story",
  image: img("story.png"),
  text: "Eliza is an online coffee store that offers the widest selection of specialty coffees and teas from around the world. From medium-dark roast single origin to flavored espresso beans, they offer a variety of ethically sourced products to tantalize any customer’s palate. For those looking for unique brewing equipment, Eliza also carries a full range of quality espresso makers, grinders, brewers, French presses and more. On top of all that, their baristas are highly trained professionals who know exactly how to make the perfect cup for each customer. Whether it's for home or business use, Eliza has you covered - all conveniently available at the click of a button!",
  more: "more",
  dotActive: img("dot-active.svg"),
  dot: img("dot.svg"),
};

// ---------- Services ----------
export const services = {
  title: "services",
  items: [
    { label: "equipment", icon: img("service-equipment.svg") },
    { label: "type of coffee", icon: img("service-coffee.svg") },
    { label: "take a way", icon: img("service-takeaway.svg") },
    { label: "beans variant", icon: img("service-beans.svg") },
    { label: "pastry", icon: img("service-pastry.svg") },
  ],
};

// ---------- Offer ----------
export const offer = {
  title: "offer",
  prefix: "up to",
  discount: "50%",
  suffix: "off",
  text: "At our cafe, we take pride in providing our customers with the best coffee around. Our carefully-selected coffees come from some of the most renowned coffee growing regions in the world, ensuring that each cup is unrivaled in flavor and freshness.",
  button: "shop now",
  image: img("offer-bags.png"),
};

// ---------- Reserve a table ----------
export const reserve = {
  title: "Reserve a Table",
  image: img("reserve.png"),
  button: "reserve",
  guests: ["1", "2", "3", "4", "5", "6", "7", "8+"],
  icons: {
    date: img("icon-calendar.svg"),
    time: img("icon-time.svg"),
    guest: img("icon-guests.svg"),
    arrow: img("icon-arrow-down.svg"),
    name: img("icon-person.svg"),
    phone: img("icon-phone.svg"),
    email: img("icon-email.svg"),
  },
  placeholders: {
    date: "Date",
    time: "Time",
    guest: "Guest",
    name: "your name",
    phone: "your phone",
    email: "your email",
  },
};

// ---------- Recommended ----------
export const recommended = {
  title: "recommended",
  prevArrow: img("arrow-circle-prev.svg"),
  nextArrow: img("arrow-circle-next.svg"),
  divider: img("divider.svg"),
  cartIcon: img("icon-cart-thin.svg"),
  infoIcon: img("icon-info.svg"),
  products: [
    { name: "arabica", roast: "dark roast", image: img("product-1.png") },
    { name: "house blend", roast: "dark roast", image: img("product-2.png") },
    { name: "Robusta", roast: "dark roast", image: img("product-3.png") },
  ],
};

// ---------- Popular menu ----------
// `pull` = how many px the line is pulled toward the centre image (staggered look)
export const popularMenu = {
  title: "popular menu",
  image: img("popular-menu.png"),
  glow: img("glow-menu.svg"),
  line: img("menu-line.svg"),
  linkIcon: img("icon-arrow-box.svg"),
  link: "our menu",
  left: [
    { name: "chocolate", price: "$40.00", pull: 62 },
    { name: "double es", price: "$25.00", pull: 0 },
    { name: "caramel", price: "$45.00", pull: 42 },
    { name: "doppio", price: "$50.00", pull: 124 },
  ],
  right: [
    { name: "espersso", price: "$30.00", pull: 62 },
    { name: "cappuccino", price: "$30.00", pull: 0 },
    { name: "mocha", price: "$25.00", pull: 42 },
    { name: "latte", price: "$25.00", pull: 124 },
  ],
};

// ---------- Blog ----------
export const blog = {
  title: "our blog",
  more: "more",
  posts: [
    {
      id: "great-coffee",
      title: "how to make a great coffee",
      text: "Making a cup of coffee doesn't have to be complicated. Start by gathering your supplies: coffee grounds, water, and a French press, mug or other vessel. Next, measure out 2 tablespoons of ground coffee per 8 ounces of water. If you're using a French press, pour the measured grounds into the bottom of the press followed by hot water (between 195-205 degrees Fahrenheit). Let sit for three minutes before gently pushing down on the filter to trap the grounds at the bottom; this will create an intense flavor with slightly heavier body than filtered methods. If you have neither a French press nor filter, just pour your measured grounds directly into a mug or vessel and top with piping hot water. Give it a stir and let it sit for 3-4 minutes before consuming--but don't leave it too long as this method won't produce quite as bold of a flavor as either filtering or pressing would!",
      diagram: img("blog-diagram.svg"),
      legend: [
        { label: "steamed milk", dot: img("dot-milk.svg") },
        { label: "milk foam", dot: img("dot-foam.svg") },
        { label: "espersso", dot: img("dot-espresso.svg") },
      ],
    },
    {
      id: "caffeine",
      title: "Why does caffeine make us stay awake?",
      text: "Caffeine works by blocking adenosine receptors in the brain, which facilitates energy production and makes us feel more alert. Caffeine also increases adrenaline levels, further boosting your energy and heart rate, as well as other hormones like dopamine that can make you feel more awake. The combination of these effects makes caffeine a stimulant that is all-too common in both food and drinks to give us an extra boost of energy when we need it most. It's no wonder why so many people rely on caffeinated beverages - it really can make us stay awake!",
      cups: [
        { label: "50%", icon: img("cup-50.svg") },
        { label: "75%", icon: img("cup-75.svg") },
        { label: "100%", icon: img("cup-100.svg") },
      ],
    },
    {
      id: "types",
      title: "Different types of coffee Explained",
      text: "Coffee is a staple in the lives of many and comes in a variety of forms. Whether you prefer hot or iced, espresso-based or filter, you’re spoilt for choice. To help beginners navigate their first foray into the world of coffee, let’s breakdown some basic categories: Espresso is an especially intense type of brewed coffee made by forcing pressurized water through finely ground beans. It has a strong flavor and can be used to make all manner of delicious drinks like flat whites, cappuccinos and lattes. Filter coffee is made with a paper filter that holds back most grounds before allowing the liquid to drip down into your cup. Its taste is less intense than that of espresso but still robust enough to serve with milk or flavored syrups if desired. Cold brew on the other hand isn't actually brewed using heat but rather steeped in cold water overnight to produce a smooth yet sweet drink - great over ice! Finally there's nitro which takes cold brew and injects it (through nitrogen) with carbon dioxide for an even creamier texture and slightly sweet flavor profile. No matter what you choose, chances are you won't be disappointed!",
      banner: img("blog-types.png"),
    },
  ],
};

// ---------- Customer reviews ----------
// Only Tyler's review text exists in the Figma design; add the others here.
export const reviews = {
  title: "customer review",
  background: img("bg-customer.png"),
  prevArrow: img("arrow-review-prev.svg"),
  nextArrow: img("arrow-review-next.svg"),
  quote: img("quote.svg"),
  stars: [
    img("star-1.svg"),
    img("star-2.svg"),
    img("star-3.svg"),
    img("star-4.svg"),
  ],
  items: [
    { id: 1, avatar: img("review-1.png") },
    { id: 2, avatar: img("review-2.png") },
    {
      id: 3,
      avatar: img("review-3.png"),
      name: "Tyler",
      role: "Student",
      text: "I love spending my downtime in a cozy coffee shop, surrounded by the sweet aroma of freshly brewed drinks and pastries.",
    },
    { id: 4, avatar: img("review-4.png") },
    { id: 5, avatar: img("review-5.png") },
  ],
};

// ---------- Subscribe ----------
export const subscribe = {
  text: "subscribe to our newsletter, discounts and promotions",
  placeholder: "Your Email Address",
  button: "subscribe",
  icon: img("icon-bell.svg"),
};

// ---------- Footer ----------
export const footer = {
  background: img("footer-bg.png"), // export manually from Figma node 12:3581
  grinder: img("grinder.svg"),
  socialLabel: "social media:",
  social: [
    { name: "LinkedIn", icon: img("icon-linkedin.svg"), href: "#" },
    { name: "Pinterest", icon: img("icon-pinterest.svg"), href: "#" },
    { name: "Instagram", icon: img("icon-instagram.svg"), href: "#" },
  ],
  columns: [
    { title: "about", links: ["our story", "FAQ", "careers"] },
    { title: "customer recourses", links: ["menu", "locations", "support"] },
    {
      title: "services",
      links: ["payment options", "refunds & exchanges", "limitation of liability"],
    },
  ],
  contact: [
    { icon: img("icon-location.svg"), text: "12 jhon Avenue #35 - new York" },
    { icon: img("icon-mail.svg"), text: "elizacoffee@coffee.com", href: "mailto:elizacoffee@coffee.com" },
    { icon: img("icon-phone-android.svg"), text: "+1-222-34-ELIZA" },
  ],
  copyright: ["Created By Elinaui9", "Copyright 2023 Eliza Coffee . All rights reserved."],
};
