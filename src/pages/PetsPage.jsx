import React, { useState } from 'react'
import { Search, Filter, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ProfileCard from '../components/ProfileCard'
import ActionForm from '../components/ActionForm'
import AIStatusIndicator from '../components/AIStatusIndicator'

export default function PetsPage() {
  const { state } = useApp()
  const [selectedPet, setSelectedPet] = useState(null)
  const [showApplication, setShowApplication] = useState(false)
  const [filters, setFilters] = useState({
    species: '',
    size: '',
    age: '',
    temperament: ''
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [isMatching, setIsMatching] = useState(false)

  const filteredPets = state.pets.filter(pet => {
    const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecies = !filters.species || pet.species === filters.species
    const matchesSize = !filters.size || pet.size === filters.size
    const matchesAge = !filters.age || (
      filters.age === 'young' && pet.age <= 2 ||
      filters.age === 'adult' && pet.age > 2 && pet.age <= 7 ||
      filters.age === 'senior' && pet.age > 7
    )
    const matchesTemperament = !filters.temperament || 
                              pet.temperament_tags?.some(tag => 
                                tag.toLowerCase().includes(filters.temperament.toLowerCase())
                              )

    return matchesSearch && matchesSpecies && matchesSize && matchesAge && matchesTemperament
  })

  const handlePetAction = (pet) => {
    setSelectedPet(pet)
    if (state.currentView === 'adopter') {
      setShowApplication(true)
    }
  }

  const handleApplicationSuccess = (application) => {
    setShowApplication(false)
    setSelectedPet(null)
    alert(`Application submitted successfully! Application ID: ${application.appId}`)
  }

  const handleAIMatch = () => {
    setIsMatching(true)
    setTimeout(() => {
      setIsMatching(false)
      // In a real app, this would update the AI compatibility scores
      alert('AI matching complete! Check your compatibility scores.')
    }, 3000)
  }

  if (showApplication && selectedPet) {
    return (
      <div className="max-w-4xl mx-auto">
        <ActionForm
          variant="adoption_application"
          petData={selectedPet}
          onSuccess={handleApplicationSuccess}
          onCancel={() => {
            setShowApplication(false)
            setSelectedPet(null)
          }}
        />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl lg:text-4xl font-bold text-text-primary">
          {state.currentView === 'adopter' ? 'Find Your Perfect Pet' : 'Manage Available Pets'}
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          {state.currentView === 'adopter' 
            ? 'Browse our available pets and find your perfect match with AI-powered compatibility scoring'
            : 'Manage your shelter\'s available pets and view adoption applications'
          }
        </p>
      </div>

      {/* AI Matching Status */}
      {isMatching && (
        <AIStatusIndicator
          variant="matching"
          progress={66}
          message="Analyzing pet personalities and your preferences..."
        />
      )}

      {/* Search and Filters */}
      <div className="card p-6 space-y-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search pets by name or breed..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 input"
            />
          </div>
          
          {state.currentView === 'adopter' && (
            <button
              onClick={handleAIMatch}
              disabled={isMatching}
              className="btn-primary flex items-center space-x-2"
            >
              <Star className="h-4 w-4" />
              <span>{isMatching ? 'Matching...' : 'AI Match Me'}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Species</label>
            <select
              value={filters.species}
              onChange={(e) => setFilters({...filters, species: e.target.value})}
              className="input"
            >
              <option value="">All Species</option>
              <option value="Dog">Dogs</option>
              <option value="Cat">Cats</option>
              <option value="Rabbit">Rabbits</option>
              <option value="Bird">Birds</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Size</label>
            <select
              value={filters.size}
              onChange={(e) => setFilters({...filters, size: e.target.value})}
              className="input"
            >
              <option value="">All Sizes</option>
              <option value="Small">Small</option>
              <option value="Medium">Medium</option>
              <option value="Large">Large</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Age</label>
            <select
              value={filters.age}
              onChange={(e) => setFilters({...filters, age: e.target.value})}
              className="input"
            >
              <option value="">All Ages</option>
              <option value="young">Young (0-2 years)</option>
              <option value="adult">Adult (3-7 years)</option>
              <option value="senior">Senior (8+ years)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Temperament</label>
            <select
              value={filters.temperament}
              onChange={(e) => setFilters({...filters, temperament: e.target.value})}
              className="input"
            >
              <option value="">All Temperaments</option>
              <option value="friendly">Friendly</option>
              <option value="active">Active</option>
              <option value="calm">Calm</option>
              <option value="intelligent">Intelligent</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => setFilters({species: '', size: '', age: '', temperament: ''})}
              className="btn-secondary w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-text-secondary">
          Showing {filteredPets.length} of {state.pets.length} pets
        </p>
        
        {state.currentView === 'adopter' && (
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Star className="h-4 w-4 text-accent" />
            <span>Compatibility scores powered by AI</span>
          </div>
        )}
      </div>

      {/* Pets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPets.map((pet) => (
          <ProfileCard
            key={pet.petId}
            variant="pet"
            data={pet}
            onAction={handlePetAction}
            actionLabel={state.currentView === 'adopter' ? 'Apply to Adopt' : 'View Details'}
          />
        ))}
      </div>

      {filteredPets.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-bg rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="h-12 w-12 text-text-secondary" />
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">No pets found</h3>
          <p className="text-text-secondary">
            Try adjusting your search criteria or filters to find more pets.
          </p>
        </div>
      )}
    </div>
  )
}