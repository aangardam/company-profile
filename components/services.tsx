import { Card } from '@/components/ui/card';
import { Building2, Zap, Users, ClipboardCheck } from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: 'Residential Construction',
    description: 'High-quality residential projects from single family homes to multi-unit apartment complexes.',
  },
  {
    icon: Zap,
    title: 'Commercial Buildings',
    description: 'Office buildings, retail spaces, and commercial complexes designed for modern businesses.',
  },
  {
    icon: Users,
    title: 'Infrastructure Projects',
    description: 'Roads, bridges, and public infrastructure that connect communities and drive development.',
  },
  {
    icon: ClipboardCheck,
    title: 'Project Management',
    description: 'End-to-end project management ensuring timely completion and budget compliance.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Comprehensive construction solutions tailored to meet your specific project needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-6 sm:p-8 hover:shadow-lg transition-shadow border border-border"
              >
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
