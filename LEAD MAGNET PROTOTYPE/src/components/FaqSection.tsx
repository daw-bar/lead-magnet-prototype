import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { Typography } from './Typography';
import { Card } from './Card';
export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = [{
    question: 'How is Causo different from other cold outreach tools?',
    answer: "Other tools help you send more emails faster. Causo helps you send the right emails to the right people. It's the difference between a spray-and-pray approach and surgical precision. Unlike traditional tools that rely on templates, Causo is a smart agentic AI platform with specialized agents that handle everything end-to-end: prospect research, contact finding, personalized messaging, and campaign management."
  }, {
    question: 'Does Causo send emails from my mailbox?',
    answer: "Yes. Causo sends from your actual Gmail address that customers expect to hear from. You won't need to purchase multiple domains, warm up sketchy addresses, or worry about spam filters. We send emails at a natural, human pace with hyper-personalized content that maintains your sender reputation while dramatically improving deliverability and response rates."
  }, {
    question: "Aren't you sending too few emails?",
    answer: 'Cold email volume has increased by 40% over the last 5 years, while reply rates have plummeted 3x in the same period. The inbox is noisier than ever. Sending fewer emails to the right people with highly relevant, personalized content massively improves reply rates. A 20% reply rate on 50 targeted emails beats a 1% reply rate on 1,000 generic blasts every time.'
  }, {
    question: 'When will Causo be released?',
    answer: "We're working on building a world-class product and will release when it's ready. We're a group of highly action-biased people, so it won't be long. Waitlist members will get first access."
  }, {
    question: 'How can I contact you?',
    answer: "Shoot us an email at hello@causo.ai - we'd love to hear from you!"
  }];
  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return <section className="pt-4 sm:pt-12 md:pt-16 pb-16 sm:pb-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <Typography variant="h2" className="text-center mb-8 sm:mb-16">
          Frequently asked questions
        </Typography>
        <div className="space-y-3 sm:space-y-5">
          {faqs.map((faq, index) => <Card key={index} className={openIndex === index ? 'shadow-lg' : 'shadow-sm'} hover={false}>
              <button className={`flex justify-between items-center w-full p-4 sm:p-6 text-left transition-colors ${openIndex === index ? 'bg-white' : 'bg-white hover:bg-gray-50'}`} onClick={() => toggleFaq(index)}>
                <Typography variant="h4" className="text-gray-900">
                  {faq.question}
                </Typography>
                {openIndex === index ? <ChevronUpIcon className="h-6 w-6 text-primary flex-shrink-0 ml-4" /> : <ChevronDownIcon className="h-6 w-6 text-gray-500 flex-shrink-0 ml-4" />}
              </button>
              {openIndex === index && <div className="px-4 sm:px-6 pb-4 sm:pb-6 bg-white">
                  <Typography variant="body" className="leading-relaxed">
                    {faq.answer}
                  </Typography>
                </div>}
            </Card>)}
        </div>
      </div>
    </section>;
};