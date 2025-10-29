import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export const CTASection = () => {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Welcome!',
      description: "You've successfully joined our community!",
    });
    setEmail('');
  };

  return (
    <section className="py-24 bg-primary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 mb-6">
            <span className="text-sm font-semibold text-primary-foreground">JOIN US</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary-foreground">
            LET'S BUILD
            <br />
            <span className="text-primary-foreground">SOMETHING GREAT</span>
          </h2>

          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Subscribe to get updates on new projects, articles, and exclusive development insights.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-primary-foreground text-foreground border-2 border-primary-foreground h-12 text-base"
            />
            <Button
              type="submit"
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold whitespace-nowrap h-12"
            >
              Join Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </form>

          <p className="text-xs text-primary-foreground/60 mt-4">
            No spam, unsubscribe anytime. Your email is safe with us.
          </p>
        </div>
      </div>
    </section>
  );
};
