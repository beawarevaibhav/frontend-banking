import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from "./components/header";
import Hero from "./components/hero";
import WhyChoose from "./components/whyChoose";
import StatsSection from "./components/StatsSection";
import FeaturesSection from './components/FeaturesSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <Header />
   <Hero />
    <WhyChoose />
    <StatsSection />
    <FeaturesSection />
    <CTASection />
    <Footer />

    </>
  )
}

export default App
