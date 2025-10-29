import React, { useState } from 'react';
import { Button } from './Button';
import { Card } from './Card';
import { Input } from './Input';
import { Typography } from './Typography';
import { Badge } from './Badge';
import { RocketIcon, UsersIcon, LightbulbIcon, CheckIcon, SendIcon } from 'lucide-react';
export const PersonasSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    website: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const personas = [{
    icon: <RocketIcon className="h-8 w-8 text-primary" />,
    title: 'Solo Founders',
    description: "You built something amazing with AI tools, but you don't have much sales experience. You'd rather code than cold call, but you need customers to survive."
  }, {
    icon: <UsersIcon className="h-8 w-8 text-primary" />,
    title: 'Small Teams (2-10 people)',
    description: "Everyone on your team is wearing multiple hats and focusing on execution. Nobody is doing only sales full time, but revenue won't grow itself."
  }, {
    icon: <LightbulbIcon className="h-8 w-8 text-primary" />,
    title: 'Just Starting Out',
    description: 'This is your first business. You can create incredible products, but you have no idea how to find and convince customers to buy them.'
  }];
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      // In a real implementation, you would submit to Google Sheets API
      // For this demo, we'll simulate a successful submission after a delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSubmitted(true);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return <section className="pt-8 sm:pt-16 pb-8 sm:pb-12 md:pb-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-16">
          {/* Personas Section */}
          <div className="mb-6 sm:mb-12">
            <Typography variant="h2" className="text-left">
              If this is you...
            </Typography>
          </div>
          {/* Three cards in a row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            {personas.map((persona, index) => <Card key={index} className="p-6 sm:p-8 shadow-md">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 sm:mb-6">
                  {persona.icon}
                </div>
                <Typography variant="h3" className="mb-2 sm:mb-3">
                  {persona.title}
                </Typography>
                <Typography variant="body">{persona.description}</Typography>
              </Card>)}
          </div>
          {/* Then you need Causo text - aligned right with same size as title */}
          <div className="mt-8 sm:mt-12 mb-16 sm:mb-32 flex justify-end">
            <Typography variant="h2" className="text-gray-900">
              ...then you need{' '}
              <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                Causo
              </span>
            </Typography>
          </div>
          {/* Waitlist Form */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-black p-6 sm:p-10 rounded-3xl shadow-xl">
              <Typography variant="h2" className="text-white mb-3 sm:mb-4">
                Join the waitlist
              </Typography>
              <Typography className="text-white/70 mb-6 sm:mb-8">
                Be among the first to experience AI-powered outreach that
                actually gets replies.
              </Typography>
              {!isSubmitted ? <form onSubmit={handleSubmit}>
                  <div className="space-y-5">
                    <Input type="text" id="fullName" name="fullName" label="Full Name *" required value={formData.fullName} onChange={handleChange} variant="dark" placeholder="Your name" />
                    <Input type="email" id="email" name="email" label="Work Email *" required value={formData.email} onChange={handleChange} variant="dark" placeholder="you@company.com" />
                    <Input type="text" id="website" name="website" label="Website or LinkedIn" value={formData.website} onChange={handleChange} variant="dark" placeholder="https://" />
                    {error && <div className="text-warning text-sm">{error}</div>}
                    <div className="pt-2">
                      <Button type="submit" variant="primary" size="large" disabled={isSubmitting} className="w-full">
                        {isSubmitting ? 'Processing...' : 'Get Early Access'}
                      </Button>
                    </div>
                  </div>
                </form> : <Card variant="dark" className="text-center p-8 border border-primary/30 bg-primary/10">
                  <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/20 mb-4">
                    <span className="text-3xl">🎉</span>
                  </div>
                  <Typography variant="h3" className="text-primary mb-3">
                    You're on the list!
                  </Typography>
                  <Typography className="text-white/80">
                    We'll notify you as soon as Causo is ready for early access.
                  </Typography>
                  <div className="mt-4 flex justify-center">
                    <Badge variant="success" size="medium" className="flex items-center gap-1">
                      <CheckIcon className="h-3 w-3" />
                      <span>Waitlist Confirmed</span>
                    </Badge>
                  </div>
                </Card>}
              <div className="mt-8 text-sm text-white/60 space-y-3">
                <p className="font-medium text-white/80">What happens next?</p>
                <p>
                  We'll notify you as soon as Causo is ready, plus you'll get
                  exclusive early access and insider updates.
                </p>
                <p>No spam, ever. Unsubscribe anytime.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};