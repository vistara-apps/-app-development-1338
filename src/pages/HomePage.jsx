import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Users, Brain, Star, CheckCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function HomePage() {
  const { state } = useApp()

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Matching',
      description: 'Our advanced AI analyzes pet behavior and family dynamics to create perfect matches.',
      color: 'text-purple-600'
    },
    {
      icon: CheckCircle,
      title: 'Automated Screening',
      description: 'Streamlined application process saves time for shelters and adopters.',
      color: 'text-green-600'
    },
    {
      icon: Heart,
      title: 'Post-Adoption Support',
      description: 'Personalized guidance and resources ensure successful long-term adoptions.',
      color: 'text-red-600'
    },
    {
      icon: Users,
      title: 'Community Network',
      description: 'Connect with volunteers, foster families, and other pet lovers.',
      color: 'text-blue-600'
    }
  ]

  const stats = [
    { number: '10,000+', label: 'Successful Adoptions' },
    { number: '95%', label: 'Match Success Rate' },
    { number: '500+', label: 'Partner Shelters' },
    { number: '24/7', label: 'AI Support Available' }
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-8 py-12 lg:py-20">
        <div className="space-y-6">
          <h1 className="text-4xl lg:text-6xl font-bold text-text-primary leading-tight">
            Smarter Pet Adoptions
            <br />
            <span className="text-primary">Powered by AI</span>
          </h1>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            PawfectMatch AI connects the right pets with the right families using advanced AI matching,
            reducing returns and increasing long-term adoption success.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/pets" className="btn-primary text-lg px-8 py-4">
            Find Your Perfect Pet
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          
          {state.currentView === 'shelter' && (
            <Link to="/dashboard" className="btn-secondary text-lg px-8 py-4">
              Shelter Dashboard
            </Link>
          )}
        </div>

        {/* Hero Image */}
        <div className="mt-12 relative">
          <div className="aspect-w-16 aspect-h-9 lg:aspect-h-6">
            <img
              src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=600&fit=crop"
              alt="Happy family with adopted pets"
              className="w-full h-[400px] lg:h-[500px] object-cover rounded-xl shadow-2xl"
            />
          </div>
          
          {/* Floating Stats */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-surface/95 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-border">
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">95%</div>
                  <div className="text-sm text-text-secondary">Match Success</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">AI</div>
                  <div className="text-sm text-text-secondary">Powered</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-text-secondary">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary">
            Why Choose PawfectMatch AI?
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Our comprehensive platform addresses every aspect of the pet adoption journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="card p-6 text-center space-y-4 hover:shadow-lg transition-shadow">
                <div className={`w-16 h-16 ${feature.color.replace('text-', 'bg-').replace('-600', '-100')} rounded-full flex items-center justify-center mx-auto`}>
                  <Icon className={`h-8 w-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-text-primary">{feature.title}</h3>
                <p className="text-text-secondary">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary/5 rounded-2xl p-8 lg:p-16">
        <div className="text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary">
            Making a Real Impact
          </h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-3xl lg:text-4xl font-bold text-primary">{stat.number}</div>
                <div className="text-text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary">
            How It Works
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Our AI-powered process makes pet adoption smarter and more successful
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-primary">1</span>
            </div>
            <h3 className="text-xl font-semibold text-text-primary">Complete Your Profile</h3>
            <p className="text-text-secondary">
              Tell us about your lifestyle, experience, and what you're looking for in a pet
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-primary">2</span>
            </div>
            <h3 className="text-xl font-semibold text-text-primary">AI Finds Matches</h3>
            <p className="text-text-secondary">
              Our AI analyzes pet behavior and your profile to suggest perfect matches
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-primary">3</span>
            </div>
            <h3 className="text-xl font-semibold text-text-primary">Ongoing Support</h3>
            <p className="text-text-secondary">
              Get personalized guidance and support throughout the adoption journey
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-8 py-12 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl">
        <h2 className="text-3xl lg:text-4xl font-bold text-text-primary">
          Ready to Find Your Perfect Match?
        </h2>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Join thousands of families who have found their perfect pet companion through PawfectMatch AI
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/pets" className="btn-primary text-lg px-8 py-4">
            Start Browsing Pets
          </Link>
          <Link to="/support" className="btn-secondary text-lg px-8 py-4">
            Learn More
          </Link>
        </div>
      </section>
    </div>
  )
}