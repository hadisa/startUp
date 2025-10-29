import { useEffect } from 'react';
import { useThemeStore } from '@/store/themeStore';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Partners } from '@/components/Partners';
import { Projects } from '@/components/Projects';
import { Services } from '@/components/Services';
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

const Index = () => {
  const { theme, setTheme } = useThemeStore();

  useEffect(() => {
    // Initialize theme on mount
    const root = window.document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
  }, [theme, setTheme]);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Partners />
        <Projects />
        <Services />
        <Testimonials />
        <Contact />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
