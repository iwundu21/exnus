import { Gem, Github, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12 items-center">
            <div>
                 <Link href="#home" className="flex items-center gap-2 text-xl font-bold mb-4">
                    <Gem className="h-6 w-6 text-logo-gold" />
                    <span className="text-foreground">Exnus</span>
                </Link>
                <p className="text-muted-secondary-text">Decentralizing collaboration, together.</p>
            </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-border">
          <p className="text-sm text-muted-secondary-text">
            &copy; {new Date().getFullYear()} Exnus Protocol. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-secondary-text hover:text-white transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-secondary-text hover:text-white transition-colors">
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
