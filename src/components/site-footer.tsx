import { Icons } from "@/components/icons";
import { Button } from "./ui/button";
import Link from "next/link";
import { Twitter, Instagram, Linkedin, Github } from "lucide-react";

export default function SiteFooter() {
    const socialLinks = [
        { icon: <Twitter />, href: '#', name: 'Twitter' },
        { icon: <Github />, href: '#', name: 'Github' },
        { icon: <Instagram />, href: '#', name: 'Instagram' },
        { icon: <Linkedin />, href: '#', name: 'LinkedIn' },
    ];
  return (
    <footer className="bg-background border-t">
      <div className="container py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center space-x-2 mb-4">
                <Icons.logo className="h-8 w-8 text-primary" />
                <span className="font-bold text-lg font-display">TechFest Central</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              The premier technical festival for tomorrow&apos;s innovators and leaders.
            </p>
             <div className="flex space-x-1 mt-4 -ml-2">
                {socialLinks.map((link) => (
                    <Button key={link.name} variant="ghost" size="icon" asChild>
                    <Link href={link.href} aria-label={link.name}>
                        {link.icon}
                    </Link>
                    </Button>
                ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-2">
            <div>
              <h4 className="font-semibold mb-3 font-display">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-primary">About</Link></li>
                <li><Link href="/events" className="hover:text-primary">Events</Link></li>
                <li><Link href="/schedule" className="hover:text-primary">Schedule</Link></li>
                <li><Link href="/sponsors" className="hover:text-primary">Sponsors</Link></li>
                 <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 font-display">Community</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Blog</Link></li>
                <li><Link href="#" className="hover:text-primary">Discord</Link></li>
                <li><Link href="#" className="hover:text-primary">Forum</Link></li>
              </ul>
            </div>
             <div>
              <h4 className="font-semibold mb-3 font-display">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
                 <li><Link href="#" className="hover:text-primary">Code of Conduct</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TechFest Central. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
