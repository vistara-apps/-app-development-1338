import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import ChatInterface from '../components/ChatInterface'
import { MessageCircle, Book, Video, FileText, Search } from 'lucide-react'

export default function SupportPage() {
  const { state } = useApp()
  const [selectedPet, setSelectedPet] = useState(null)
  const [activeCategory, setActiveCategory] = useState('getting-started')
  const [searchTerm, setSearchTerm] = useState('')

  const supportCategories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: Book,
      articles: [
        { title: 'How to Create Your Profile', content: 'Step-by-step guide to setting up your adopter profile...' },
        { title: 'Understanding AI Compatibility Scores', content: 'Learn how our AI calculates pet-family matches...' },
        { title: 'Application Process Overview', content: 'What to expect during the adoption application process...' }
      ]
    },
    {
      id: 'pet-care',
      title: 'Pet Care',
      icon: FileText,
      articles: [
        { title: 'First Week Home', content: 'Essential tips for your pet\'s first week in their new home...' },
        { title: 'Training Basics', content: 'Fundamental training techniques for new pet owners...' },
        { title: 'Health & Wellness', content: 'Maintaining your pet\'s health and recognizing warning signs...' }
      ]
    },
    {
      id: 'troubleshooting',
      title: 'Troubleshooting',
      icon: Video,
      articles: [
        { title: 'Behavioral Issues', content: 'Common behavioral problems and solutions...' },
        { title: 'Adjustment Period', content: 'Helping your pet adjust to their new environment...' },
        { title: 'When to Contact Support', content: 'Know when to reach out for professional help...' }
      ]
    }
  ]

  const filteredArticles = supportCategories
    .find(cat => cat.id === activeCategory)
    ?.articles.filter(article => 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.content.toLowerCase().includes(searchTerm.toLowerCase())
    ) || []

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl lg:text-4xl font-bold text-text-primary">
          Support & Resources
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Get personalized help and access comprehensive resources for your pet adoption journey
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* AI Chat Support */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-text-primary flex items-center space-x-2">
            <MessageCircle className="h-6 w-6" />
            <span>AI Support Assistant</span>
          </h2>
          
          {/* Pet Selection for Personalized Support */}
          {state.pets.length > 0 && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-text-primary">
                Get help with a specific pet (optional):
              </label>
              <select
                value={selectedPet?.petId || ''}
                onChange={(e) => {
                  const pet = state.pets.find(p => p.petId === e.target.value)
                  setSelectedPet(pet || null)
                }}
                className="input"
              >
                <option value="">General support</option>
                {state.pets.map(pet => (
                  <option key={pet.petId} value={pet.petId}>
                    {pet.name} ({pet.breed})
                  </option>
                ))}
              </select>
            </div>
          )}

          <ChatInterface
            variant="agent_support"
            petData={selectedPet}
          />
        </div>

        {/* Quick Resources */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-text-primary">Quick Resources</h2>
          
          <div className="space-y-4">
            {[
              {
                title: 'Emergency Contacts',
                description: 'Important numbers for urgent situations',
                action: 'View Contacts',
                color: 'bg-red-50 border-red-200 text-red-800'
              },
              {
                title: 'Local Veterinarians',
                description: 'Find recommended vets in your area',
                action: 'Find Vets',
                color: 'bg-blue-50 border-blue-200 text-blue-800'
              },
              {
                title: 'Training Resources',
                description: 'Professional trainers and classes',
                action: 'Browse Trainers',
                color: 'bg-green-50 border-green-200 text-green-800'
              },
              {
                title: 'Pet Insurance',
                description: 'Protect your pet with insurance options',
                action: 'Compare Plans',
                color: 'bg-purple-50 border-purple-200 text-purple-800'
              }
            ].map((resource, index) => (
              <div key={index} className={`border rounded-lg p-4 ${resource.color}`}>
                <h3 className="font-semibold mb-1">{resource.title}</h3>
                <p className="text-sm mb-3">{resource.description}</p>
                <button className="text-sm font-medium hover:underline">
                  {resource.action} →
                </button>
              </div>
            ))}
          </div>

          {/* Contact Information */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Need Human Help?</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <span>📧</span>
                <a href="mailto:support@pawfectmatch.ai" className="text-primary hover:underline">
                  support@pawfectmatch.ai
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <span>📞</span>
                <a href="tel:1-800-PAWFECT" className="text-primary hover:underline">
                  1-800-PAWFECT (1-800-729-3328)
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <span>🕒</span>
                <span className="text-text-secondary">Monday-Friday 9am-6pm EST</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Knowledge Base */}
      <div className="card p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <h2 className="text-2xl font-semibold text-text-primary">Knowledge Base</h2>
          
          <div className="mt-4 lg:mt-0 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {supportCategories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-primary text-white'
                    : 'bg-bg text-text-secondary hover:text-text-primary hover:bg-border'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{category.title}</span>
              </button>
            )
          })}
        </div>

        {/* Articles */}
        <div className="space-y-4">
          {filteredArticles.map((article, index) => (
            <div key={index} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold text-text-primary mb-2">{article.title}</h3>
              <p className="text-text-secondary text-sm line-clamp-2">{article.content}</p>
              <button className="text-primary text-sm font-medium hover:underline mt-2">
                Read More →
              </button>
            </div>
          ))}

          {filteredArticles.length === 0 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-bg rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-text-secondary" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">No articles found</h3>
              <p className="text-text-secondary">
                Try adjusting your search terms or browse different categories.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Success Stories */}
      <div className="card p-8 bg-gradient-to-r from-primary/10 to-accent/10">
        <h2 className="text-2xl font-semibold text-text-primary mb-6 text-center">
          Success Stories from Our Community
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              name: 'Sarah & Max',
              story: 'The AI matching was spot-on! Max fits perfectly into our active family lifestyle.',
              image: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=100&h=100&fit=crop&crop=face'
            },
            {
              name: 'David & Luna',
              story: 'Post-adoption support helped us through Luna\'s adjustment period. She\'s thriving now!',
              image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=100&h=100&fit=crop&crop=face'
            }
          ].map((story, index) => (
            <div key={index} className="bg-surface rounded-lg p-6 border border-border">
              <div className="flex items-start space-x-4">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-text-primary">{story.name}</h4>
                  <p className="text-text-secondary text-sm mt-1">"{story.story}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}