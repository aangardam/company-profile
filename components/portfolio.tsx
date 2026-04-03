'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    id: 1,
    title: 'Meridian Residences',
    category: 'Residential',
    image: '/project-1.jpg',
    description: '25-story luxury apartment complex with 150 units',
  },
  {
    id: 2,
    title: 'Tech Hub Office Park',
    category: 'Commercial',
    image: '/project-2.jpg',
    description: 'Modern office building spanning 50,000 sq meters',
  },
  {
    id: 3,
    title: 'Cross City Bridge',
    category: 'Infrastructure',
    image: '/project-3.jpg',
    description: 'Cable-stayed bridge connecting two urban centers',
  },
  {
    id: 4,
    title: 'Central Shopping Mall',
    category: 'Commercial',
    image: '/project-4.jpg',
    description: 'Multi-level retail and entertainment complex',
  },
];

export function Portfolio() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const visibleProjects = [
    projects[currentIndex],
    projects[(currentIndex + 1) % projects.length],
    projects[(currentIndex + 2) % projects.length],
  ];

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Showcase of our completed projects that demonstrate quality and expertise.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {visibleProjects.map((project, index) => (
            <div key={project.id} className="group relative overflow-hidden rounded-lg">
              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-gray-200 rounded-lg">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors duration-300 flex items-end p-6 rounded-lg">
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-full">
                  <p className="text-sm font-medium text-accent mb-2">{project.category}</p>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-200">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4">
          <Button
            size="icon"
            variant="outline"
            onClick={prevProject}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button
            size="icon"
            variant="outline"
            onClick={nextProject}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
