import React from 'react';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'Enterprise Identity & Access at Scale',
    description: 'Architected and scaled authentication and access systems supporting 9,400+ organizations and 500K+ identities—cutting auth support inquiries by 45% and group sync latency by 55%.',
    technologies: ['Okta', 'SAML / OIDC', 'SCIM', 'RBAC / PBAC', 'Microservices', 'AWS']
  },
  {
    title: 'High-Stakes Platform Migration',
    description: 'Led cross-functional engineering execution to migrate 75K+ enterprise customers in 6 months without disrupting critical workflows, unlocking $120M+ in revenue.',
    technologies: ['C#', '.NET Core', 'Ruby', 'AWS Lambda', 'PostgreSQL', 'DataDog']
  },
  {
    title: 'Global Workforce & Benefits Platform',
    description: 'Spearheaded a global benefits platform from the ground up and modernized monoliths into microservices—delivering $100K in ops savings in 2 quarters and 80% faster onboarding.',
    technologies: ['TypeScript', 'Node.js', 'React', 'AWS Lambda', 'SQS / SNS', 'PostgreSQL']
  },
  {
    title: 'Lab Automation & High-Usability Product UX',
    description: 'Built scientific automation and robot workstation software for life sciences pipelines, as well as polymorphic web and mobile apps in close partnership with product designers.',
    technologies: ['UI/UX Collaboration', 'Mobile Apps', 'Automation', 'Full-Stack', 'REST APIs']
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-16 md:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-12 text-center">
          Selected Work &amp; Systems Built
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={index}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;