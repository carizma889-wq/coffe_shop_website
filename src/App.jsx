import Navigation from "./components/Navigation/Navigation";
import Hero from "./components/Hero/Hero";
import OurStory from "./components/OurStory/OurStory";

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <OurStory />
      </main>
    </>
  );
}
