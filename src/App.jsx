import Navigation from "./components/Navigation/Navigation";
import Hero from "./components/Hero/Hero";
import OurStory from "./components/OurStory/OurStory";
import Services from "./components/Services/Services";
import Offer from "./components/Offer/Offer";

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <OurStory />
        <Services />
        <Offer />
      </main>
    </>
  );
}
