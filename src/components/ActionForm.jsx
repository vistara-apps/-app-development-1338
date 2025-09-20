import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function ActionForm({ variant = 'adoption_application', petData, onSuccess, onCancel }) {
  const { actions } = useApp()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    experience: '',
    lifestyle: '',
    housing: '',
    otherPets: '',
    availability: '',
    skills: '',
    motivation: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      if (variant === 'adoption_application') {
        const application = await actions.submitApplication(petData.petId, formData)
        onSuccess?.(application)
      } else if (variant === 'volunteer_signup') {
        const volunteer = await actions.addVolunteer(formData)
        onSuccess?.(volunteer)
      }
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (variant === 'adoption_application') {
    return (
      <div className="card p-6">
        <h2 className="text-2xl font-semibold text-text-primary mb-6">
          Apply to Adopt {petData?.name}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="input"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="input"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="input"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Housing Type *
              </label>
              <select
                name="housing"
                value={formData.housing}
                onChange={handleInputChange}
                className="input"
                required
              >
                <option value="">Select housing type</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="condo">Condo</option>
                <option value="farm">Farm</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Address *
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              rows={2}
              className="input"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Previous Pet Experience
            </label>
            <textarea
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              rows={3}
              className="input"
              placeholder="Tell us about your experience with pets..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Lifestyle & Activity Level
            </label>
            <textarea
              name="lifestyle"
              value={formData.lifestyle}
              onChange={handleInputChange}
              rows={3}
              className="input"
              placeholder="Describe your daily routine and activity level..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Other Pets in Household
            </label>
            <textarea
              name="otherPets"
              value={formData.otherPets}
              onChange={handleInputChange}
              rows={2}
              className="input"
              placeholder="List any other pets you currently have..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Why do you want to adopt {petData?.name}?
            </label>
            <textarea
              name="motivation"
              value={formData.motivation}
              onChange={handleInputChange}
              rows={3}
              className="input"
              placeholder="Tell us what draws you to this pet..."
            />
          </div>

          <div className="flex space-x-4 pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary flex-1"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    )
  }

  if (variant === 'volunteer_signup') {
    return (
      <div className="card p-6">
        <h2 className="text-2xl font-semibold text-text-primary mb-6">
          Volunteer Registration
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="input"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="input"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="input"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Availability *
              </label>
              <select
                name="availability"
                value={formData.availability}
                onChange={handleInputChange}
                className="input"
                required
              >
                <option value="">Select availability</option>
                <option value="weekdays">Weekdays</option>
                <option value="weekends">Weekends</option>
                <option value="flexible">Flexible</option>
                <option value="evenings">Evenings</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Skills & Interests
            </label>
            <textarea
              name="skills"
              value={formData.skills}
              onChange={handleInputChange}
              rows={3}
              className="input"
              placeholder="What skills or interests would you bring to volunteering?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Previous Volunteer Experience
            </label>
            <textarea
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              rows={3}
              className="input"
              placeholder="Tell us about your volunteer experience..."
            />
          </div>

          <div className="flex space-x-4 pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary flex-1"
            >
              {isSubmitting ? 'Submitting...' : 'Register as Volunteer'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    )
  }

  return null
}