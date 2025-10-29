import React from 'react';
import { TargetIcon, EditIcon, MailIcon, LayoutIcon, CheckIcon, XIcon } from 'lucide-react';
import { Typography } from './Typography';
import { AnimatedFeature } from './AnimatedFeature';
import { Badge } from './Badge';
import { Carousel } from './Carousel';
import { CarouselCard, ResultCard } from './CarouselCard';
export const ComparisonSection = () => {
  // Solution section data
  const solutionFeatures = [{
    icon: <TargetIcon className="h-6 w-6 text-white" />,
    title: 'Smart Discovery',
    description: "Tell Causo about your product. Our AI learns your business in a 2-minute conversation, then finds prospects who actually need what you're building."
  }, {
    icon: <EditIcon className="h-6 w-6 text-white" />,
    title: 'Perfect Personalization',
    description: 'AI writes like you. Every email is crafted specifically for each recipient. No templates, no spam, just thoughtful messages that get replies.'
  }, {
    icon: <MailIcon className="h-6 w-6 text-white" />,
    title: 'Your Inbox, Your Brand',
    description: 'Sends from your Gmail. Real emails from your actual address. No domain warming, no deliverability issues, no spam folders.'
  }, {
    icon: <LayoutIcon className="h-6 w-6 text-white" />,
    title: 'End-to-End Platform',
    description: 'Everything in one place. No juggling subscriptions to multiple different tools. From understanding your business to sending emails, Causo handles your entire outreach workflow seamlessly.'
  }];
  const solutionResults = ['10 minutes of setup', 'Zero technical complexity', 'One integrated platform'];
  const problemResults = [{
    number: '464',
    text: 'emails average to get 1 customer'
  }, {
    number: '91.5%',
    text: 'of outreach completely ignored'
  }, {
    number: '2%',
    text: 'average response rate across industries'
  }];
  // Mobile-optimized shorter result texts
  const mobileResults = [{
    number: '464',
    text: 'emails per customer'
  }, {
    number: '91.5%',
    text: 'of emails ignored'
  }, {
    number: '2%',
    text: 'response rate'
  }];
  // Mobile carousel data
  const oldWayCards = [{
    title: 'Hours of Manual Research',
    description: 'Spend hours researching every prospect manually, diving deep into LinkedIn profiles, company news, and recent funding rounds to find any angle that might work.'
  }, {
    title: 'Buy and Warm Up Domains',
    description: 'Configure DNS, SPF, DKIM authentication while waiting months for sender reputation to build, watching money drain with zero results.'
  }, {
    title: 'Write Generic Templates',
    description: 'Split test subject lines, email copy, and send times, hoping for marginal improvements that never materialize.'
  }, {
    title: 'Navigate Complex Integrations',
    description: 'Battle with Salesforce connections, juggle multiple subscription tools, and sync data between platforms that break constantly.'
  }, {
    title: 'Monitor Deliverability Issues',
    description: 'Track open rates, spam folder placement, and sender reputation while your carefully crafted messages vanish into digital void.'
  }, {
    title: 'Manually Personalize Every Email',
    description: 'Spend precious hours crafting individual touches for each prospect. Cross your fingers and hope for responses that rarely come.'
  }];
  return <section className="pt-8 sm:pt-16 md:pt-16 pb-8 sm:pb-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Desktop View - Modified to place Results cards below titles but above main content */}
        <div className="hidden md:grid md:grid-cols-2 gap-16">
          {/* Problem Column - "How everyone else does outreach" */}
          <div className="bg-[#F8F9FA] p-10 rounded-3xl shadow-lg overflow-hidden border border-gray-300 relative flex flex-col">
            {/* Notebook lines background - keeping only this part */}
            <div className="absolute inset-0 z-0 opacity-15">
              <div className="h-full w-full" style={{
              backgroundImage: 'linear-gradient(to right, #4A5568 1px, transparent 1px), linear-gradient(to bottom, #4A5568 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}></div>
            </div>
            <div className="relative z-10 flex-1 flex flex-col">
              <Badge variant="default" size="medium" className="mb-6 uppercase tracking-[3px] font-extrabold font-black text-[#1F2937]">
                HOW EVERYONE ELSE DOES OUTREACH
              </Badge>
              {/* Results section moved to top - with X icons and bolded numbers */}
              <div className="bg-white/80 p-5 rounded-lg border border-gray-300 shadow-sm mb-6">
                <div className="grid grid-cols-1 gap-5">
                  {problemResults.map((result, index) => <div key={index} className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0 rounded-full bg-warning bg-opacity-10 flex items-center justify-center mr-4">
                        <XIcon className="h-5 w-5 text-warning" strokeWidth={3} />
                      </div>
                      <Typography className="font-medium text-warning font-['Courier_New',monospace]">
                        <span className="font-bold">{result.number}</span>{' '}
                        {result.text}
                      </Typography>
                    </div>)}
                </div>
              </div>
              {/* Main content - Wall of text with corporate styling */}
              <div className="text-[#374151] text-[1rem] leading-[1.7] text-justify font-['Courier_New',monospace] bg-white/70 p-4 rounded-lg border border-gray-300 shadow-sm flex-grow">
                <p>
                  <span className="font-bold text-black font-mono">
                    Spend hours on prospect research and database shopping.
                  </span>{' '}
                  Research every prospect manually, diving deep into LinkedIn
                  profiles, company news, and recent funding rounds to find any
                  angle that might work.{' '}
                  <span className="font-bold text-black font-mono">
                    Buy and warm up domains for weeks.
                  </span>{' '}
                  Configure DNS, SPF, DKIM authentication while waiting months
                  for sender reputation to build, watching money drain with zero
                  results.{' '}
                  <span className="font-bold text-black font-mono">
                    Write generic templates and A/B test endlessly.
                  </span>{' '}
                  Split test subject lines, email copy, and send times, hoping
                  for marginal improvements that never materialize.{' '}
                  <span className="font-bold text-black font-mono">
                    Navigate complex CRM integrations and tool management.
                  </span>{' '}
                  Battle with Salesforce connections, juggle multiple
                  subscription tools, and sync data between platforms that break
                  constantly.{' '}
                  <span className="font-bold text-black font-mono">
                    Monitor deliverability and watch emails disappear.
                  </span>{' '}
                  Track open rates, spam folder placement, and sender reputation
                  while your carefully crafted messages vanish into digital
                  void.{' '}
                  <span className="font-bold text-black font-mono">
                    Manually personalize every single email.
                  </span>{' '}
                  Spend precious hours crafting individual touches for each
                  prospect, researching their background, company milestones,
                  and recent activities.{' '}
                  <span className="font-bold text-black font-mono">
                    Cross your fingers and hope for responses that rarely come.
                  </span>{' '}
                  Send thousands of emails into the darkness, praying for
                  meetings that never book and deals that never close.
                </p>
              </div>
            </div>
          </div>
          {/* Solution Column - "How Causo works" */}
          <div className="bg-black p-10 rounded-3xl shadow-lg overflow-hidden relative flex flex-col">
            <div className="relative z-10 flex-1 flex flex-col">
              <div className="text-center">
                <Badge variant="primary" size="medium" className="mb-6 uppercase tracking-[3px] inline-block">
                  OUTREACH WITH CAUSO
                </Badge>
              </div>
              {/* Bottom Benefits Card - moved to the top below title */}
              <div className="bg-gray-900 rounded-2xl p-6 border border-primary/30 mb-6">
                <div className="grid grid-cols-1 gap-5">
                  {solutionResults.map((result, index) => <div key={index} className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0 rounded-full bg-success bg-opacity-10 flex items-center justify-center mr-4">
                        <CheckIcon className="h-5 w-5 text-success" strokeWidth={3} />
                      </div>
                      <Typography className="font-medium text-success">
                        {result}
                      </Typography>
                    </div>)}
                </div>
              </div>
              {/* Feature blocks - evenly distributed */}
              <div className="flex-grow flex flex-col">
                <AnimatedFeature icon={solutionFeatures[0].icon} title={solutionFeatures[0].title} description={solutionFeatures[0].description} delay={0} className="mb-4" />
                <div className="flex-grow flex flex-col justify-evenly">
                  <AnimatedFeature icon={solutionFeatures[1].icon} title={solutionFeatures[1].title} description={solutionFeatures[1].description} delay={150} className="mb-4" />
                  <AnimatedFeature icon={solutionFeatures[2].icon} title={solutionFeatures[2].title} description={solutionFeatures[2].description} delay={300} className="mb-4" />
                  <AnimatedFeature icon={solutionFeatures[3].icon} title={solutionFeatures[3].title} description={solutionFeatures[3].description} delay={450} className="mb-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Mobile View - Carousel Layout - Unchanged */}
        <div className="md:hidden space-y-8">
          {/* Old Way Section */}
          <div>
            <div className="text-center mb-4">
              <Badge variant="default" size="medium" className="uppercase tracking-[3px] font-extrabold font-black text-[#1F2937] inline-block">
                HOW EVERYONE ELSE DOES OUTREACH
              </Badge>
            </div>
            <Carousel className="mb-4">
              {oldWayCards.map((card, index) => <CarouselCard key={index} title={card.title} description={card.description} variant="light" />)}
            </Carousel>
            <ResultCard results={mobileResults} variant="light" className="mb-10" />
          </div>
          {/* Causo Way Section */}
          <div>
            <div className="text-center mb-4">
              <Badge variant="primary" size="medium" className="uppercase tracking-[3px] inline-block">
                OUTREACH WITH CAUSO
              </Badge>
            </div>
            <Carousel className="mb-4">
              {solutionFeatures.map((feature, index) => <CarouselCard key={index} title={feature.title} description={feature.description} icon={feature.icon} variant="dark" />)}
            </Carousel>
            <ResultCard results={solutionResults.map(text => ({
            text
          }))} variant="dark" />
          </div>
        </div>
      </div>
    </section>;
};