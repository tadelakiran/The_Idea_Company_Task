import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Programs from './components/Programs';
import IdeasLab from './components/IdeasLab';
import Mentors from './components/Mentors';
import SuccessStories from './components/SuccessStories';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero />
      <HowItWorks />
      <Programs />
      <IdeasLab />
      <Mentors />
      <SuccessStories />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
