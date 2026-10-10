import PizzaHero from '../components/PizzaHero'; 
import MainMenu from '../components/MainMenu';
import Banner from "../components/Banner"
import PizzaGrid from '../components/PizzaGrid'
import EventsSection from '../components/EventsSection';
import AboutSection from '../components/AboutSection';

export default function HomePage() {
  return (
    <div className="w-full bg-[#1a0b05] flex flex-col">
      <PizzaHero />
    
      <MainMenu />

      <Banner/>

      <PizzaGrid/>

      <EventsSection/>

      <AboutSection/>
    </div>
  );
}
