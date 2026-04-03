import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { Services } from '@/components/services';
import { Portfolio } from '@/components/portfolio';
import { Testimonials } from '@/components/testimonials';
import { About } from '@/components/about';
import { Careers } from '@/components/careers';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Testimonials />
      <About />
      <Careers />
      <Contact />
      <Footer />
    </main>
  );
}
