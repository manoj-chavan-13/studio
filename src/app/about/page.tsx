import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Calendar, Trophy } from 'lucide-react';
import PageHeader from '@/components/page-header';

const teamMembers = [
  {
    name: 'Alex Johnson',
    role: 'Lead Organizer',
    imageUrl: 'https://picsum.photos/seed/person1/400/400',
    hint: 'person portrait',
  },
  {
    name: 'Maria Garcia',
    role: 'Head of Events',
    imageUrl: 'https://picsum.photos/seed/person2/400/400',
    hint: 'person portrait',
  },
  {
    name: 'James Smith',
    role: 'Sponsorship Coordinator',
    imageUrl: 'https://picsum.photos/seed/person3/400/400',
    hint: 'person portrait',
  },
  {
    name: 'Priya Patel',
    role: 'Marketing Lead',
    imageUrl: 'https://picsum.photos/seed/person4/400/400',
    hint: 'person portrait',
  },
];

const stats = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    value: '5,000+',
    label: 'Participants Last Year',
  },
  {
    icon: <Calendar className="h-8 w-8 text-primary" />,
    value: '50+',
    label: 'Total Events',
  },
  {
    icon: <Trophy className="h-8 w-8 text-primary" />,
    value: '$20,000+',
    label: 'In Prizes',
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="About TechFest Central"
        description="Learn about our mission, history, and the team that makes it all happen."
      />
      <div className="container py-16 md:py-24">
        <section className="mb-24">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <h2 className="font-headline text-4xl font-bold text-foreground">
                Our Vision
              </h2>
              <p>
                TechFest Central was born from a desire to create a platform
                where the brightest minds could converge to share ideas,
                showcase their skills, and push the boundaries of technology. We
                envision a future where every student has the opportunity to
                engage with cutting-edge tech and collaborate on solving
                real-world problems.
              </p>
              <h3 className="font-headline text-3xl font-bold text-foreground">
                A Rich History of Innovation
              </h3>
              <p>
                Since our inception in 2015, TechFest Central has grown from a
                small, campus-only event into one of the largest and most
                anticipated technical festivals in the region. Each year, we
                strive to bring more exciting events, workshops, and speakers,
                fostering a vibrant community of innovators and leaders.
              </p>
            </div>
            <div>
              <Image
                src="https://picsum.photos/seed/teamwork/800/600"
                alt="Organizing team in discussion"
                width={800}
                height={600}
                className="rounded-lg object-cover shadow-lg"
                data-ai-hint="team collaboration"
              />
            </div>
          </div>
        </section>

        <section className="mb-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    {stat.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="font-headline text-4xl font-bold">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-12 text-center font-headline text-4xl font-bold md:text-5xl">
            Meet the Team
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group relative overflow-hidden rounded-lg"
              >
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={member.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                  <h3 className="font-headline text-xl font-bold text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm text-accent">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
