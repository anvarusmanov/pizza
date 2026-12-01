import { lazy, Suspense } from 'react';
import PizzaHero from '../components/PizzaHero';
import MainMenu from '../components/MainMenu';

const Banner = lazy(() => import('../components/Banner'));
const PizzaGrid = lazy(() => import('../components/PizzaGrid'));
const EventsSection = lazy(() => import('../components/EventsSection'));
const AboutSection = lazy(() => import('../components/AboutSection'));

export default function HomePage() {
  return (
    <div className="w-full bg-[#1a0b05] flex flex-col">
      <PizzaHero />
      <MainMenu />

      <Suspense fallback={<div className="h-40 bg-[#1a0b05]" />}>
        <Banner />
        <PizzaGrid />
        <EventsSection />
        <AboutSection />
      </Suspense>
    </div>
  );
}
