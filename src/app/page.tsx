import Image from 'next/image';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

import { events, faqs } from '@/lib/mock-data';
import Countdown from '@/components/countdown';
import EventCard from '@/components/event-card';
import SponsorsMarquee from '@/components/sponsors-marquee';

export default function Home() {
  const featuredEvents = events.slice(0, 3);
  const festivalEndDate = new Date('2024-12-31T23:59:59');

  return (
    <div className="flex flex-col">
      <section className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
         <div className="absolute inset-0 bg-primary z-0" />
        <Image
          src="https://picsum.photos/seed/techfest-hero/1920/1080"
          alt="Tech festival"
          fill
          className="object-cover opacity-10"
          data-ai-hint="technology festival"
        />
        <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-headline text-5xl font-extrabold tracking-tight text-primary-foreground md:text-7xl">
            TechFest Central
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
            Where innovation, technology, and talent converge. Join us for an
            unforgettable experience.
          </p>
          <div className="mt-8">
            <Countdown date={festivalEndDate} />
          </div>
          <Button asChild size="lg" className="mt-8">
            <Link href="/events">
              Explore Events <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="featured-events" className="py-16 md:py-24">
        <div className="container">
          <h2 className="mb-12 text-center font-headline text-4xl font-bold md:text-5xl">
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

      <section id="sponsors" className="bg-secondary py-16 md:py-24">
        <div className="container">
          <h2 className="mb-12 text-center font-headline text-3xl font-bold md:text-4xl">
            Our Valued Sponsors
          </h2>
          <SponsorsMarquee />
        </div>
      </section>

      <section id="faq" className="py-16 md:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-headline text-4xl font-bold md:text-5xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Find answers to common questions about TechFest Central.
              </p>
            </div>
            <Accordion type="single" collapsible className="w-full">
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
