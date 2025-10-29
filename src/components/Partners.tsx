import { Code2, Database, Zap, Layout } from 'lucide-react';

const partners = [
  { name: 'React', icon: Code2 },
  { name: 'Node.js', icon: Database },
  { name: 'TypeScript', icon: Zap },
  { name: 'Tailwind', icon: Layout },
];

export const Partners = () => {
  return (
    <section className="py-8 bg-primary">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3 text-primary-foreground font-bold text-lg md:text-xl opacity-90 hover:opacity-100 transition-opacity"
              >
                <Icon className="h-6 w-6 md:h-8 md:w-8" />
                <span>{partner.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
