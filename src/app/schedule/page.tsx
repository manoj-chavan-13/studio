import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PageHeader from '@/components/page-header';
import { schedule } from '@/lib/mock-data';
import { Download, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function SchedulePage() {
  const days = Array.from(new Set(schedule.map((item) => item.day)));

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Festival Schedule"
        description="Plan your time at TechFest Central with our interactive schedule."
      />
      <div className="container py-16 md:py-24">
        <div className="flex justify-end gap-2 mb-8">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export as PDF
          </Button>
          <Button variant="outline">
            <CalendarIcon className="mr-2 h-4 w-4" />
            Add to Calendar (ICS)
          </Button>
        </div>
        <Tabs defaultValue={days[0]} className="w-full">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3">
            {days.map((day) => (
              <TabsTrigger key={day} value={day}>
                Day {day}
              </TabsTrigger>
            ))}
          </TabsList>
          {days.map((day) => (
            <TabsContent key={day} value={day} className="mt-8">
              <div className="space-y-8">
                {schedule
                  .filter((item) => item.day === day)
                  .map((item) => (
                    <Card key={item.id} className="transition-all hover:shadow-md">
                      <CardHeader>
                        <Link href={`/events/${item.eventId}`}>
                          <CardTitle className="font-headline text-2xl hover:text-primary">
                            {item.title}
                          </CardTitle>
                        </Link>
                        <CardDescription>{item.category}</CardDescription>
                      </CardHeader>
                      <CardContent className="grid gap-4 md:grid-cols-3">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{item.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{item.location}</span>
                        </div>
                        <div className="md:text-right">
                          <Button asChild variant="secondary" size="sm">
                            <Link href={`/events/${item.eventId}`}>View Details</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
