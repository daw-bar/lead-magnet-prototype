import React from 'react';
import { Typography } from './Typography';
// Tech badge component for workflow cards
const TechBadge = ({
  tech
}: {
  tech: string;
}) => {
  // Color mapping based on technology type
  const getColor = (tech: string) => {
    switch (tech) {
      case 'LLMs':
        return 'bg-blue-100 text-blue-600';
      case 'CRAWL':
        return 'bg-green-100 text-green-600';
      case 'APIs':
        return 'bg-purple-100 text-purple-600';
      case 'Gmail API':
        return 'bg-red-100 text-red-600';
      case 'Google Calendar':
        return 'bg-blue-100 text-blue-600';
      case 'Calendly/cal.com':
        return 'bg-indigo-100 text-indigo-600';
      case 'A/B tests':
        return 'bg-amber-100 text-amber-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };
  return <span className={`${getColor(tech)} text-xs font-medium px-2.5 py-1 rounded-full`}>
      {tech}
    </span>;
};
// Workflow card component
const WorkflowCard = ({
  step,
  title,
  description,
  techStack
}: {
  step: number;
  title: string;
  description: string;
  techStack: string[];
}) => {
  return <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-gray-100 relative h-full flex flex-col">
      {/* Step number circle */}
      <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shadow-sm">
        {step}
      </div>
      <Typography variant="h4" className="mb-2 mt-2 text-gray-900">
        {title}
      </Typography>
      <Typography className="mb-4 text-gray-700">{description}</Typography>
      {/* Tech badges pushed to bottom with flex-grow */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {techStack.map((tech, index) => <TechBadge key={index} tech={tech} />)}
      </div>
    </div>;
};
// Main workflow section component
export const WorkflowSection = () => {
  // Workflow steps data
  const workflowSteps = [{
    step: 1,
    title: 'Onboarding',
    description: 'Understand product, goals, voice; define ICP',
    techStack: ['LLMs', 'CRAWL', 'APIs']
  }, {
    step: 2,
    title: 'Explore Campaign Ideas',
    description: 'Co-create outreach strategy; you approve',
    techStack: ['LLMs', 'CRAWL']
  }, {
    step: 3,
    title: 'Pick Companies',
    description: 'We identify the right companies; you approve',
    techStack: ['LLMs', 'CRAWL']
  }, {
    step: 4,
    title: 'Find People & Emails',
    description: 'Map decision-makers; verify emails',
    techStack: ['LLMs', 'CRAWL']
  }, {
    step: 5,
    title: 'Personalized Sequences',
    description: 'Angles relevant to each campaign and company',
    techStack: ['LLMs', 'CRAWL']
  }, {
    step: 6,
    title: 'Schedule & Send',
    description: '10-30/day from your inbox',
    techStack: ['Gmail API']
  }, {
    step: 7,
    title: 'Bookings & Handover',
    description: 'Meetings on your calendar automatically',
    techStack: ['Google Calendar', 'Calendly/cal.com']
  }, {
    step: 8,
    title: 'Monitor & Analyze',
    description: 'Track replies; learn and optimize',
    techStack: ['LLMs', 'APIs']
  }, {
    step: 9,
    title: 'Double Down / Test',
    description: 'Scale what works or test new ideas',
    techStack: ['LLMs', 'A/B tests']
  }];
  // Get cards for each row in the correct order
  const firstRowCards = [workflowSteps[0], workflowSteps[1], workflowSteps[2]];
  const secondRowCards = [workflowSteps[3], workflowSteps[4], workflowSteps[5]]; // Cards 4, 5, 6 in order
  const thirdRowCards = [workflowSteps[6], workflowSteps[7], workflowSteps[8]];
  return <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <Typography variant="h2" className="text-gray-900 mb-4">
            How Causo Actually Works
          </Typography>
        </div>
        {/* Clean 3x3 grid layout with consistent card sizing */}
        <div className="relative z-10 mb-16">
          {/* First row: 1 → 2 → 3 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {firstRowCards.map(card => <WorkflowCard key={card.step} step={card.step} title={card.title} description={card.description} techStack={card.techStack} />)}
          </div>
          {/* Second row: 4 → 5 → 6 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {secondRowCards.map(card => <WorkflowCard key={card.step} step={card.step} title={card.title} description={card.description} techStack={card.techStack} />)}
          </div>
          {/* Third row: 7 → 8 → 9 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {thirdRowCards.map(card => <WorkflowCard key={card.step} step={card.step} title={card.title} description={card.description} techStack={card.techStack} />)}
          </div>
        </div>
        {/* Footer callout box */}
        <div className="bg-gray-900 rounded-xl p-6 border-l-4 border-primary shadow-lg">
          <div className="flex items-center">
            <div className="text-primary mr-3 text-2xl font-mono">/&gt;</div>
            <Typography className="text-white font-medium text-lg">
              Causo is a marriage of 15+ AI agents and over 10+ different APIs
              to simulate a best-in-class sales professional's approach
            </Typography>
          </div>
        </div>
      </div>
    </section>;
};