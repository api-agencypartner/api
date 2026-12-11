import Shell from '@/components/Shell';
import Hero, { Header } from '@/components/Hero';
import Solutions from '@/components/Solutions';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Reviews from '@/components/Reviews';
import { Industries, TechStack } from '@/components/Industries';
import Awards from '@/components/Awards';
import { Process, Quality } from '@/components/Process';
import { Contact, FAQ, Footer } from '@/components/Contact';

export default function Page() {
  return (
    <Shell>
      <Header />
      <main>
        <Hero />
        <Solutions />
        <About />
        <Projects />
        <Reviews />
        <section className="dark-band">
          <Industries />
          <TechStack />
        </section>
        <Awards />
        <div className="dark-band dark-band--2">
          <Process />
          <Quality />
        </div>
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </Shell>
  );
}
