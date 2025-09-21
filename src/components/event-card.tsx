import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Calendar, Trophy } from 'lucide-react';
import type { Event } from '@/lib/types';
import { cn } from '@/lib/utils';

interface EventCardProps {
  event: Event;
  className?: string;
}

export default function EventCard({ event, className }: EventCardProps) {
  return (
    <Card className={cn("flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-secondary", className)}>
      <Link href={`/events/${event.id}`} className="group flex flex-col h-full">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={event.imageHint}
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute top-4 left-4">
             <Badge>{event.category}</Badge>
          </div>
        </div>
        <CardHeader>
          <h3 className="font-display text-xl font-bold group-hover:text-primary transition-colors">{event.title}</h3>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-3">
            {event.description}
          </p>
        </CardContent>
        <CardFooter className="flex justify-between items-center text-sm text-muted-foreground mt-auto bg-muted/50 py-3 px-6">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>
              {new Date(event.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
          <div className="flex items-center gap-2">
             <Trophy className="h-4 w-4 text-amber-400" />
             <span>${event.prizeMoney.toLocaleString()}</span>
          </div>
        </CardFooter>
      </Link>
    </Card>
  );
}
