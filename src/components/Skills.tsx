import React from 'react';
import SkillCategory from './SkillCategory';

const skillCategories = [
  {
    title: 'Architecture & Infrastructure',
    skills: ['Distributed Systems', 'Microservices', 'AWS / Cloud-Native', 'API Performance', 'Enterprise IAM (Okta, SAML, OIDC, SCIM)']
  },
  {
    title: 'Deployment & Enablement',
    skills: ['CI/CD Velocity', 'Docker & Kubernetes', 'Feature Flagging', 'Observability (DataDog)', 'Developer Tooling']
  },
  {
    title: 'Product, UI/UX & Mobile',
    skills: ['React & TypeScript', 'Mobile Applications', 'Design-Engineering Collaboration', 'High-Usability UX', 'Lab & Workflow Automation']
  },
  {
    title: 'Languages & Frameworks',
    skills: ['TypeScript / Node.js', 'C# / .NET Core', 'Python / Flask', 'Ruby / Rails / Sinatra', 'Go / Java']
  },
  {
    title: 'Data & Storage',
    skills: ['PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB', 'Redis']
  },
  {
    title: 'Engineering Leadership',
    skills: ['Scaling Distributed Teams', 'Hiring & Mentorship', 'Cross-Functional Execution', 'Agile Delivery', 'Technical Strategy']
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-12 text-center">
          Technical Skills
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCategory 
              key={index} 
              title={category.title} 
              skills={category.skills} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;