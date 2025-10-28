import { Cube } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 sm:mb-0">
            <Cube className="h-5 w-5 text-primary" />
            <span className="font-bold font-headline">3D Showcase</span>
          </div>
          <p className="text-sm text-foreground/60">
            &copy; {currentYear} 3D Showcase. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
