import Image from 'next/image';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/page-header';
import { sponsors } from '@/lib/mock-data';
import SponsorsForm from '@/components/sponsors-form';
import Link from 'next/link';

const tiers = {
  Platinum: sponsors.filter((s) => s.tier === 'Platinum'),
  Gold: sponsors.filter((s) => s.tier === 'Gold'),
  Silver: sponsors.filter((s) => s.tier === 'Silver'),
};

export default function SponsorsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="Our Sponsors"
        description="We are grateful for the support of our sponsors who make this festival possible."
      />
      <div className="container py-16 md:py-24">
        {Object.entries(tiers).map(([tier, tierSponsors]) => (
          tierSponsors.length > 0 && (
            <section key={tier} className="mb-16">
              <h2 className="mb-8 text-center font-headline text-3xl font-bold md:text-4xl">
                {tier} Sponsors
              </h2>
              <div
                className={`grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4 ${
                  tier === 'Platinum' ? 'lg:grid-cols-3' : ''
                }`}
              >
                {tierSponsors.map((sponsor) => (
                  <Link href={sponsor.website} key={sponsor.id} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center rounded-lg border bg-card p-6 transition-all hover:shadow-lg hover:border-primary">
                    <Image
                      src={sponsor.logoUrl}
                      alt={sponsor.name}
                      width={tier === 'Platinum' ? 200 : 150}
                      height={tier === 'Platinum' ? 100 : 75}
                      className="object-contain brightness-0 dark:brightness-100 dark:invert transition-transform group-hover:scale-105"
                      data-ai-hint="company logo"
                    />
                  </Link>
                ))}
              </div>
            </section>
          )
        ))}

        <section className="mt-24 rounded-lg bg-secondary p-8 md:p-16">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-headline text-3xl font-bold md:text-4xl">
                Become a Sponsor
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Join us in fostering innovation and supporting the next
                generation of tech leaders. By sponsoring TechFest Central, you
                gain unique access to a pool of bright and motivated students.
              </p>
              <Button asChild className="mt-8" size="lg">
                <Link href="#">Download Sponsorship Packet</Link>
              </Button>
            </div>
            <div>
              <SponsorsForm />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
