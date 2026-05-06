import { MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2 font-semibold">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <MapPin className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            UrbanScore
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} UrbanScore. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
