import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Calendar,
  Users,
  Trophy,
  Info,
  Clock,
  Ticket,
} from 'lucide-react';
import { events } from '@/lib/mock-data';
import Countdown from '@/components/countdown';
import { notFound } from 'next/navigation';

export default function EventDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const event = events.find((e) => e.id === parseInt(params.slug));

  if (!event) {
    notFound();
  }
  
  const registrationDeadline = new Date(event.date);
  registrationDeadline.setDate(registrationDeadline.getDate() - 1);


  return (
    <div className="flex flex-col">
      <section className="relative h-[40vh] min-h-[300px] w-full overflow-hidden bg-secondary">
        <Image
          src={event.imageUrl}
          alt={event.title}
          fill
          className="object-cover"
          data-ai-hint={event.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="container relative z-10 flex h-full flex-col items-start justify-end pb-12">
          <h1 className="font-headline text-4xl font-bold text-white md:text-6xl">
            {event.title}
          </h1>
          <p className="mt-2 text-lg text-slate-200">{event.category}</p>
        </div>
      </section>

      <div className="container py-16 md:py-24">
        <div className="grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <h2 className="font-headline text-3xl font-bold text-foreground">
                Description
              </h2>
              <p>{event.description}</p>

              <h2 className="font-headline text-3xl font-bold text-foreground">
                Rules & Eligibility
              </h2>
              <ul>
                {event.rules.map((rule, index) => (
                  <li key={index}>{rule}</li>
                ))}
              </ul>

              <h2 className="font-headline text-3xl font-bold text-foreground">
                Event Schedule
              </h2>
              <p>
                The event will take place on{' '}
                <strong>
                  {new Date(event.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </strong>
                .
              </p>
            </div>
            
            <div className="mt-12">
               <h2 className="font-headline text-3xl font-bold text-foreground mb-6">
                Event FAQ
              </h2>
              <Accordion type="single" collapsible className="w-full">
              {event.faq.map((faqItem, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-semibold">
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

          <aside className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">
                  Event Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>
                    {new Date(event.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <span>
                    Team Size: {event.teamSize.min} - {event.teamSize.max}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-primary" />
                  <span>Prize Pool: ${event.prizeMoney.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Info className="h-5 w-5 text-primary" />
                  <span>Category: {event.category}</span>
                </div>
                
                <div className="pt-4">
                    <h3 className="mb-2 font-semibold text-center">Registration Closes In:</h3>
                    <div className="text-center font-mono text-2xl">
                        <Countdown date={registrationDeadline} />
                    </div>
                </div>

                <Button size="lg" className="w-full mt-4">
                  <Ticket className="mr-2 h-5 w-5" />
                  Register Now
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
