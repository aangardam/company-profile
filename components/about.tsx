import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  'Over 15 years of industry experience',
  'Experienced team of engineers and architects',
  'Commitment to safety and quality standards',
  'On-time and on-budget project delivery',
  'State-of-the-art equipment and technology',
  'Dedicated customer support',
];

export function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden order-2 lg:order-1">
            <Image
              src="/about-bg.jpg"
              alt="Construction team discussing plans"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
                About Us
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                Building Excellence Since 2008
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              PT Konstruksi Sejahtera is a premier construction company specializing in residential, commercial, and infrastructure projects. With over 15 years of experience, we&apos;ve earned a reputation for delivering outstanding results.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground font-medium">{feature}</p>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
              Learn More About Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
