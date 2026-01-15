import Link from 'next/link';
import { Logo } from './ui/logo';

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for safe and simple stays.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Vishram Stays. All rights reserved.</p>
        </div>
        <div className="flex gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
