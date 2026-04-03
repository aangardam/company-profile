import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Ahmad Suryanto',
    role: 'Property Developer',
    content: 'Exceptional quality and professionalism. PT Konstruksi Sejahtera delivered our project on schedule and within budget.',
    rating: 5,
  },
  {
    name: 'Siti Nurhaliza',
    role: 'Project Manager',
    content: 'Their attention to detail and commitment to safety standards is outstanding. Highly recommend for any construction project.',
    rating: 5,
  },
  {
    name: 'Budi Hartono',
    role: 'Business Owner',
    content: 'Professional team, excellent communication, and superior workmanship. They transformed our vision into reality perfectly.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Hear from satisfied clients who&apos;ve worked with us on their construction projects.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 sm:p-8 flex flex-col gap-4 border border-border hover:shadow-lg transition-shadow"
            >
              {/* Rating */}
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-muted-foreground text-base leading-relaxed italic">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div className="pt-4 border-t border-border">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
