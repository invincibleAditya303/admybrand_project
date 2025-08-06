import {v4 as uuidv4} from 'uuid'

import { Button } from './components/Button';
import { FeatureItem } from './components/FeatureItem';
import { PricingCard } from './components/PricingCard';
import { TestimonialCarousel } from './components/TestimonialCarousel';
import { FAQItem } from './components/FAQItem';

const featuresList = [
  { id: uuidv4(), icon: '🧠', title: 'AI Content Generator', desc: 'Generate ad‑copy, blogs & posts in seconds.' },
  { id: uuidv4(), icon: '📊', title: 'Smart Analytics', desc: 'AI insights to optimize campaign ROI.' },
  { id: uuidv4(), icon: '🤖', title: 'Chatbot Builder', desc: 'Build chatbots that convert and automate.' },
  { id: uuidv4(), icon: '📅', title: 'Campaign Scheduler', desc: 'Schedule posts across platforms at once.' },
  { id: uuidv4(), icon: '👥', title: 'Audience Segmentation', desc: 'Target smart with AI‑segmented lists.' },
  { id: uuidv4(), icon: '🔁', title: 'Automated Workflows', desc: 'Set triggers and flows to automate tasks.' },
]

const reviews =  [
  { id: uuidv4(), name: 'Sarah, TechCorp', photo: 'https://res.cloudinary.com/dtrjr55q7/image/upload/v1742810747/female_cartoon_axc18y.jpg', text: 'ADmyBRAND’s AI literally halved our ad spend and doubled conversions!' },
  { id: uuidv4(), name: 'Michael, DesignStudio', photo: 'https://res.cloudinary.com/dtrjr55q7/image/upload/v1742810728/male_cartoon_a9llmc.jpg', text: 'Sleek UI, powerful automation—we scaled fast.' },
  { id: uuidv4(), name: 'Priya, StartUpXYZ', photo: 'https://res.cloudinary.com/dtrjr55q7/image/upload/v1754480611/3d-portrait-woman_a8ny3e.jpg', text: 'The chatbot builder is a game‑changer.' },
]

const faqs = [
  { id: uuidv4(), q: 'Is there a free trial?', a: 'Yes! 14‑day full access trial, no credit card required.' },
  { id: uuidv4(), q: 'Do you offer discounts for annual plans?', a: 'Yes — 20% discount if billed annually.' },
  { id: uuidv4(), q: 'Can I cancel anytime?', a: 'Absolutely—cancel online at any time without penalty.' },
]

export default function HomePage() {
  return (
    <main className="bg-gradient-to-br from-purple-600 to-blue-500 text-white">
      <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center p-6">
        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">ADmyBRAND AI Suite</h1>
        <p className="text-xl max-w-xl mb-8">AI‑powered marketing automation to grow smart, convert better, scale faster.</p>
        <Button href="#pricing" variant="primary" className="glass-button animate-fade-in">Start Free Trial</Button>
        {/* background hero image/video could go here */}
      </section>

      <section id="features" className="py-20 px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuresList.map(f => <FeatureItem key={f.id} {...f} />)}
      </section>

      <section id="pricing" className="py-20 bg-white text-gray-900 px-6">
        <div className="text-center mb-12"><h2 className="text-4xl font-semibold">Pricing Plans</h2></div>
        <div className="flex flex-col md:flex-row justify-center gap-8">
          <PricingCard tier="Starter" price="$29/mo" features={['1 user', 'Basic AI tools', 'Email support']} />
          <PricingCard tier="Pro" price="$99/mo" features={['Up to 10 users', 'Advanced AI tools', 'Priority support', 'Analytics']} featured />
          <PricingCard tier="Enterprise" price="Contact us" features={['Unlimited users', 'Dedicated success manager', 'Custom integrations']} />
        </div>
      </section>

      <section id="testimonials" className="py-20 px-6">
        <h2 className="text-3xl font-semibold text-center mb-8">What Our Users Say</h2>
        <TestimonialCarousel reviews={reviews}  />
      </section>

      <section id="faq" className="py-20 px-6 bg-gray-100">
        <h2 className="text-3xl font-semibold text-center mb-8">Frequently Asked Questions</h2>
        <div className="max-w‑2xl mx-auto space-y-4">
          {faqs.map((faq)=><FAQItem key={faq.id} {...faq} />)}
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-12 px-6">
        <div className="max-w‑4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div><h3 className="font-semibold mb-2">Company</h3><ul><li>About</li><li>Blog</li><li>Careers</li></ul></div>
          <div><h3 className="font-semibold mb-2">Resources</h3><ul><li>Support</li><li>Privacy Policy</li><li>Terms</li></ul></div>
          <div><h3 className="font-semibold mb-2">Contact</h3><p>support@admybrand.ai</p><div className="flex space-x-3 mt-2">
            <a>Twitter</a><a>LinkedIn</a><a>Instagram</a>
          </div></div>
        </div>
      </footer>
    </main>
  );
}

