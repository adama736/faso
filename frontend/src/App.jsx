import { useState } from 'react';
import ChatAssistant from './components/chat/ChatAssistant';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import ScrollExtras from './components/layout/ScrollExtras';
import About from './components/sections/About';
import Approach from './components/sections/Approach';
import Apps from './components/sections/Apps';
import Contact from './components/sections/Contact';
import Divisions from './components/sections/Divisions';
import Documents from './components/sections/Documents';
import Expertises from './components/sections/Expertises';
import Faq from './components/sections/Faq';
import Hero from './components/sections/Hero';
import International from './components/sections/International';
import Legal from './components/sections/Legal';
import Projects from './components/sections/Projects';
import Publications from './components/sections/Publications';
import Showcase from './components/sections/Showcase';
import Team from './components/sections/Team';
import Technologies from './components/sections/Technologies';
import { usePageEffects } from './hooks/usePageEffects';

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  usePageEffects();

  return (
    <>
      <ScrollExtras hideTopButton={chatOpen} />
      <a className="skip" href="#main">Aller au contenu</a>
      <Header />
      <main id="main">
        <Hero />
        <Expertises />
        <Showcase />
        <About />
        <Projects />
        <Apps />
        <Divisions />
        <Approach />
        <International />
        <Technologies />
        <Team />
        <Publications />
        <Documents />
        <Faq />
        <Contact />
        <Legal />
      </main>
      <Footer onOpenChat={() => setChatOpen(true)} />
      <ChatAssistant open={chatOpen} onOpenChange={setChatOpen} />
    </>
  );
}
