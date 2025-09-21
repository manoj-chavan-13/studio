import Image from 'next/image';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Cpu, Rocket, Sparkles } from 'lucide-react';

import { events, faqs } from '@/lib/mock-data';
import Countdown from '@/components/countdown';
import EventCard from '@/components/event-card';
import SponsorsMarquee from '@/components/sponsors-marquee';

export default function Home() {
  const featuredEvents = events.slice(0, 3);
  const festivalEndDate = new Date('2024-12-31T23:59:59');

  return (
    <div className="flex flex-col">
      <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden">
         <div className="absolute inset-0 bg-background z-0" />
         <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
        <Image
          src="https://picsum.photos/seed/techfest-hero/1920/1080"
          alt="Tech festival"
          fill
          className="object-cover opacity-20"
          data-ai-hint="technology festival"
          priority
        />
        <div className="container relative z-20 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-display text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            TechFest Central
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Where innovation, technology, and talent converge. Join us for an
            unforgettable experience of learning, competition, and creation.
          </p>
          <div className="mt-8">
            <Countdown date={festivalEndDate} />
          </div>
          <Button asChild size="lg" className="mt-10">
            <Link href="/events">
              Explore Events <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="about" className="py-24 sm:py-32">
        <div className="container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                The Future of Tech is Here
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                TechFest Central is more than just a festival; it's a celebration of human ingenuity. For three days, our campus transforms into a hub of technological marvels, where students, professionals, and enthusiasts come together to shape the future.
              </p>
              <dl className="mt-10 space-y-8 text-base leading-7 text-muted-foreground">
                <div className="flex gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Competition</span>
                    <Cpu className="h-7 w-7 text-primary" aria-hidden="true" />
                  </dt>
                  <dd>Engage in high-stakes competitions that test your skills against the best, from robotics to competitive programming.</dd>
                </div>
                <div className="flex gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Workshops</span>
                    <Rocket className="h-7 w-7 text-primary" aria-hidden="true" />
                  </dt>
                  <dd>Learn from industry experts in hands-on workshops covering cutting-edge topics like AI, blockchain, and quantum computing.</dd>
                </div>
                <div className="flex gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Innovation</span>
                    <Sparkles className="h-7 w-7 text-primary" aria-hidden="true" />
                  </dt>
                  <dd>Witness groundbreaking projects, pitch your startup ideas, and network with the innovators of tomorrow.</dd>
                </div>
              </dl>
            </div>
            <div className="relative h-[300px] w-full sm:h-[400px] lg:h-[500px]">
               <Image src="https://picsum.photos/seed/about-home/800/1000" alt="Students collaborating" className="rounded-2xl object-cover" fill data-ai-hint="students technology" />
               <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/10" />
            </div>
          </div>
        </div>
      </section>

      <section id="featured-events" className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <h2 className="mb-12 text-center font-display text-4xl font-bold md:text-5xl">
            Featured Events
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline">
              <Link href="/events">View All Events</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="sponsors" className="py-16 md:py-24">
        <div className="container">
          <h2 className="mb-12 text-center font-display text-3xl font-bold md:text-4xl">
            Our Valued Sponsors
          </h2>
          <SponsorsMarquee />
        </div>
      </section>

      <section id="faq" className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <div className="mx-auto max-w-4xl">
             <h2 className="text-center font-display text-4xl font-bold md:text-5xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-center text-lg text-muted-foreground">
                Find answers to common questions about TechFest Central.
              </p>
            <Accordion type="single" collapsible className="w-full mt-12">
              {faqs.map((faqItem, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-lg font-semibold">
                    {faqItem.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {faqItem.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
