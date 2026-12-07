import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  const [selectedInquiryTopic, setSelectedInquiryTopic] = useState('');

  const handleInquiryJump = (topic: string) => {
    setSelectedInquiryTopic(topic);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ServicesSection onSelectService={handleInquiryJump} />
        <PortfolioSection onDiscussProject={handleInquiryJump} />
        <WhyChooseUsSection />
        <ContactSection preselectedTopic={selectedInquiryTopic} />
      </main>
      <Footer />
    </div>
  );
}
