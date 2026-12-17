import { About } from '@/components/about';
import { Details } from '@/components/details';
import { Finale } from '@/components/finale';
import { AudienceGate } from '@/components/gate';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Program } from '@/components/program';
import { Rsvp } from '@/components/rsvp';

export default function Page() {
  return (
    <>
      <AudienceGate />
      <div id="content">
        <Header />
        <main>
          <Hero />
          <Details />
          <About />
          <Program />
          <Rsvp />
        </main>
        <Finale />
      </div>
    </>
  );
}
