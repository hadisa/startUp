import { Code2, Palette, Server, Smartphone } from 'lucide-react';
import { Card } from '@/components/ui/card';

const services = [
  {
    icon: Code2,
    title: 'Enterprise Web Development',
    description: 'Architecting and developing high-performance, scalable web applications using cutting-edge technologies including React, Next.js, and TypeScript for optimal performance and maintainability.',
  },
  {
    icon: Smartphone,
    title: 'Cross-Platform Mobile',
    description: 'Engineering native-quality mobile applications for iOS and Android using React Native, ensuring seamless user experiences across all devices and platforms.',
  },
  {
    icon: Server,
    title: 'Cloud & Backend Systems',
    description: 'Designing and implementing robust, secure, and scalable backend architectures with Node.js, Express, and modern cloud infrastructure solutions.',
  },
  {
    icon: Palette,
    title: 'Strategic UI/UX Design',
    description: 'Delivering intuitive, accessible, and visually compelling user experiences through data-driven design principles and industry best practices.',
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-semibold text-primary">OUR EXPERTISE</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-foreground">COMPREHENSIVE</span>
            <br />
            <span className="text-primary text-glow">DIGITAL SOLUTIONS</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We deliver end-to-end digital solutions that drive business growth, enhance user engagement, and optimize operational efficiency through innovative technology implementations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-6 border-2 hover:border-primary transition-all duration-300 group hover:shadow-lg hover:shadow-primary/10 bg-card"
              >
                <div className="mb-6">
                  <div className="inline-flex p-4 rounded-2xl bg-primary/10 group-hover:bg-primary transition-colors duration-300">
                    <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { value: '99.9%', label: 'System Uptime' },
            { value: '24/7', label: 'Enterprise Support' },
            { value: '50+', label: 'Technology Stack' },
            { value: '100%', label: 'Client Retention' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
