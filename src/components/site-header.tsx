import Link from "next/link";
import { MainNav } from "@/components/main-nav";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <MainNav />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <Button asChild variant="ghost" size="sm">
                <Link href="/login">Login</Link>
            </Button>
            <Button asChild size="sm">
                <Link href="/signup">Sign Up</Link>
            </Button>
             <Button asChild variant="outline" size="sm">
                <Link href="/admin/dashboard">
                    <Shield className="h-4 w-4 md:mr-2" />
                    <span className="hidden md:inline">Admin</span>
                </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
