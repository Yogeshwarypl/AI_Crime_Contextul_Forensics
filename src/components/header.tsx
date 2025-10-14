import { ShieldCheck, LogIn } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex flex-1">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">
              WhatsApp Forensic
            </span>
          </Link>
          <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
            <Link
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              href="/"
            >
              Home
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
            <Link href="/investigator">
                <Button variant="outline">Start Analysis</Button>
            </Link>
            <Button>
                <LogIn className="mr-2 h-4 w-4" />
                Login
            </Button>
        </div>
      </div>
    </header>
  );
}
