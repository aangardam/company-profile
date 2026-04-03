'use client';

import { Button } from '@/components/ui/button';
import { Briefcase, MapPin, DollarSign } from 'lucide-react';

export function Careers() {
  const jobs = [
    {
      id: 1,
      title: 'Senior Project Manager',
      department: 'Project Management',
      location: 'Jakarta',
      type: 'Full-time',
      salary: 'Rp 15-18 Juta',
      description: 'Lead and oversee construction projects from planning to completion. Manage teams, budgets, and timelines.',
    },
    {
      id: 2,
      title: 'Civil Engineer',
      department: 'Engineering',
      location: 'Jakarta & Bandung',
      type: 'Full-time',
      salary: 'Rp 12-15 Juta',
      description: 'Design and supervise construction projects. Ensure compliance with safety standards and regulations.',
    },
    {
      id: 3,
      title: 'Structural Designer',
      department: 'Design',
      location: 'Jakarta',
      type: 'Full-time',
      salary: 'Rp 10-13 Juta',
      description: 'Create detailed structural designs and technical drawings for construction projects.',
    },
    {
      id: 4,
      title: 'Health & Safety Officer',
      department: 'Safety',
      location: 'Multiple Sites',
      type: 'Full-time',
      salary: 'Rp 8-10 Juta',
      description: 'Monitor and ensure workplace safety standards. Conduct training and inspections on construction sites.',
    },
    {
      id: 5,
      title: 'Business Development Executive',
      department: 'Sales',
      location: 'Jakarta',
      type: 'Full-time',
      salary: 'Rp 10-14 Juta',
      description: 'Develop new business opportunities and maintain client relationships. Support company growth.',
    },
    {
      id: 6,
      title: 'Accounting Staff',
      department: 'Finance',
      location: 'Jakarta',
      type: 'Full-time',
      salary: 'Rp 7-9 Juta',
      description: 'Handle financial transactions, invoicing, and accounting operations for the company.',
    },
  ];

  return (
    <section id="careers" className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Join Our Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We&apos;re looking for talented professionals to help us build the future of construction. 
            Explore career opportunities and grow with us.
          </p>
        </div>

        {/* Job Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-background border border-border rounded-lg p-6 hover:shadow-lg hover:border-primary transition-all duration-300"
            >
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground mb-2">{job.title}</h3>
                <p className="text-sm text-primary font-semibold mb-3">{job.department}</p>
              </div>

              <p className="text-muted-foreground text-sm mb-4">{job.description}</p>

              {/* Job Details */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Briefcase className="w-4 h-4 text-primary" />
                  <span>{job.type}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="w-4 h-4 text-primary" />
                  <span>{job.salary}</span>
                </div>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Apply Now
              </Button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-2">
            Don&apos;t see a position that fits?
          </h3>
          <p className="text-muted-foreground mb-6">
            We&apos;re always looking for talented individuals. Send us your resume and we&apos;ll keep it on file for future opportunities.
          </p>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Send Your Resume
          </Button>
        </div>

        {/* Benefits */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-10">
            Why Work With Us?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Professional Growth',
                description: 'Develop your skills with mentorship and training programs.',
              },
              {
                title: 'Competitive Benefits',
                description: 'Health insurance, bonuses, and performance incentives.',
              },
              {
                title: 'Team Culture',
                description: 'Work in a collaborative and inclusive environment.',
              },
            ].map((benefit, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {benefit.title}
                </h4>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
