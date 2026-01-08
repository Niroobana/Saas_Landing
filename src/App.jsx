import React from 'react'
import { Hero } from './components/Hero'
import { FeaturesSection } from './components/FeaturesSection'
import { AutomationSection } from './components/AutomationSection'
import { MessagingWorkflow } from './components/MessagingWorkflow'
import { CreatorsSection } from './components/CreatorsSection'
import { IntegrationSection } from './components/IntegrationSection'
import { CTASection } from './components/CTASection'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <FeaturesSection />
      <AutomationSection />
      <MessagingWorkflow />
      <CreatorsSection />
      <IntegrationSection />
      <CTASection />
    </div>
  )
}
