import Hero from "../components/Hero";
import About from "../components/About";
import Footer from "../components/Footer";
import Benefits from "../components/Benefits";

export default function Home() {
  return (
    <div>
      <Hero />
     
      <div className="h-40" />
      <About/>

       <div className="h-80" />
      <Benefits/>
      <Footer/>
    </div>
  );
}