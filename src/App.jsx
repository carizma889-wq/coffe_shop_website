import Navigation from "./components/Navigation/Navigation";
import Hero from "./components/Hero/Hero";
import OurStory from "./components/OurStory/OurStory";
import Services from "./components/Services/Services";
import Offer from "./components/Offer/Offer";
import ReserveTable from "./components/ReserveTable/ReserveTable";
import Recommended from "./components/Recommended/Recommended";
import PopularMenu from "./components/PopularMenu/PopularMenu";
import Blog from "./components/Blog/Blog";
import Reviews from "./components/Reviews/Reviews";
import Subscribe from "./components/Subscribe/Subscribe";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <OurStory />
        <Services />
        <Offer />
        <ReserveTable />
        <Recommended />
        <PopularMenu />
        <Blog />
        <Reviews />
        <Subscribe />
      </main>
      <Footer />
    </>
  );
}
