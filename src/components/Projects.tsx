import { ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Full-Stack',
    description: 'Modern e-commerce solution with React, Node.js, and PostgreSQL',
    image: '/devs.png',
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 2,
    title: 'AI Dashboard',
    category: 'Frontend',
    description: 'Analytics dashboard with real-time data visualization',
    image: '/devs2.png',
    tags: ['React', 'TypeScript', 'D3.js'],
  },
  {
    id: 3,
    title: 'Mobile App Backend',
    category: 'Backend',
    description: 'RESTful API for mobile application with authentication',
    image: '/devs.png',
    tags: ['Node.js', 'Express', 'MongoDB'],
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-semibold text-primary">OUR SERVICES</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-foreground/60"> YOUR</span>{' '}
            <span className="text-foreground">BODY</span>
            <br />
            <span className="text-foreground/60">TRANSFORM YOUR</span>{' '}
            <span className="text-primary text-glow">LIFE!</span>
          </h2>
        </div>

        {/* Projects Grid - 3 Cards with Center Highlight */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
          {projects.map((project, index) => {
            const isCenter = index === 1;
            return (
              <Card
                key={project.id}
                className={`group overflow-hidden transition-all duration-500 bg-card relative ${isCenter
                  ? 'border-4 border-primary shadow-lg shadow-primary/20 scale-105 z-10'
                  : 'border-2 border-border hover:border-primary/50'
                  }`}
              >
                <div className={`relative overflow-hidden ${isCenter ? 'h-80' : 'h-64'}`}>
                  {/* Project Image Placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <img
                      src={project?.image}
                      alt="Developer workspace"
                      className="w-full h-full object-cover opacity-40"
                    />
                    {/* <span className={`font-bold text-primary/30 ${isCenter ? 'text-8xl' : 'text-6xl'}`}>
                      {index + 1}
                    </span> */}
                  </div>
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 w-12"
                    >
                      <ExternalLink className="h-6 w-6" />
                    </Button>
                  </div>

                  {/* Featured Badge for center card */}
                  {isCenter && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2">
                      <span className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg">
                        {project.category}
                      </span>
                    </div>
                  )}
                </div>

                <div className={`p-6 ${isCenter ? 'bg-primary/5' : ''}`}>
                  <h3
                    className={`font-bold mb-2 group-hover:text-primary transition-colors ${isCenter ? 'text-3xl' : 'text-2xl'
                      }`}
                  >
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${isCenter
                          ? 'bg-primary/20 text-primary border border-primary/30'
                          : 'bg-secondary text-secondary-foreground'
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Glow effect for center card */}
                {isCenter && (
                  <div className="absolute inset-0 -z-10 bg-primary/10 blur-2xl rounded-2xl" />
                )}
              </Card>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button size="lg" variant="outline" className="border-2 font-semibold">
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};
