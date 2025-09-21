import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import PageHeader from '@/components/page-header';
import { Mail, MapPin, Phone, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';
import ContactForm from '@/components/contact-form';

const socialLinks = [
  { icon: <Twitter />, href: '#', name: 'Twitter' },
  { icon: <Instagram />, href: '#', name: 'Instagram' },
  { icon: <Linkedin />, href: '#', name: 'LinkedIn' },
];

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="Get in Touch"
        description="We're here to help. Reach out to us with any questions or inquiries."
      />
      <div className="container py-16 md:py-24">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-headline text-3xl font-bold">Contact Us</h2>
            <p className="mt-2 text-muted-foreground">
              Fill out the form and our team will get back to you within 24
              hours.
            </p>
            <div className="mt-8 space-y-6">
              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6 text-primary" />
                <a
                  href="mailto:info@techfestcentral.com"
                  className="hover:text-primary"
                >
                  info@techfestcentral.com
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="h-6 w-6 text-primary" />
                <a href="tel:+1234567890" className="hover:text-primary">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                <p>
                  123 Innovation Drive,
                  <br /> Tech University, Knowledge City, 12345
                </p>
              </div>
            </div>
            <div className="mt-8 flex space-x-4">
              {socialLinks.map((link) => (
                <Button key={link.name} variant="outline" size="icon" asChild>
                  <Link href={link.href} aria-label={link.name}>
                    {link.icon}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
          <div className="rounded-lg border bg-card p-8 shadow-sm">
            <ContactForm />
          </div>
        </div>

        <div className="mt-24">
           <h3 className="mb-8 text-center font-headline text-3xl font-bold">Our Location</h3>
          <div className="relative h-[400px] w-full overflow-hidden rounded-lg">
            <Image
              src="https://picsum.photos/seed/map-location/1200/400"
              alt="Map showing college location"
              fill
              className="object-cover"
              data-ai-hint="map city"
            />
             <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <p className="text-white text-xl font-semibold">(Map Placeholder)</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
