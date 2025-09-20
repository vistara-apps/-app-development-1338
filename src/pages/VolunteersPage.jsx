import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import ActionForm from '../components/ActionForm'
import { Users, Plus, Calendar, MapPin } from 'lucide-react'

export default function VolunteersPage() {
  const { state, actions } = useApp()
  const [showVolunteerForm, setShowVolunteerForm] = useState(false)

  const handleVolunteerSuccess = (volunteer) => {
    setShowVolunteerForm(false)
    alert(`Volunteer registration successful! Welcome ${volunteer.name}!`)
  }

  if (showVolunteerForm) {
    return (
      <div className="max-w-4xl mx-auto">
        <ActionForm
          variant="volunteer_signup"
          onSuccess={handleVolunteerSuccess}
          onCancel={() => setShowVolunteerForm(false)}
        />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold text-text-primary">
            Volunteer Management
          </h1>
          <p className="text-lg text-text-secondary mt-2">
            {state.currentView === 'adopter' 
              ? 'Join our volunteer community and help animals find their forever homes'
              : 'Manage volunteers and coordinate community support for your organization'
            }
          </p>
        </div>

        <button
          onClick={() => setShowVolunteerForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>
            {state.currentView === 'adopter' ? 'Become a Volunteer' : 'Add Volunteer'}
          </span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 text-center">
          <div className="text-3xl font-bold text-primary">{state.volunteers.length}</div>
          <div className="text-text-secondary mt-1">Active Volunteers</div>
        </div>
        <div className="card p-6 text-center">
          <div className="text-3xl font-bold text-accent">24</div>
          <div className="text-text-secondary mt-1">Activities This Month</div>
        </div>
        <div className="card p-6 text-center">
          <div className="text-3xl font-bold text-green-600">152</div>
          <div className="text-text-secondary mt-1">Volunteer Hours</div>
        </div>
      </div>

      {/* Volunteer Opportunities */}
      <div className="card p-6">
        <h2 className="text-2xl font-semibold text-text-primary mb-6">Volunteer Opportunities</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Dog Walking',
              description: 'Help our dogs get the exercise and socialization they need',
              time: 'Weekdays 9am-5pm',
              skills: 'Animal handling experience preferred'
            },
            {
              title: 'Cat Socialization',
              description: 'Spend time with cats to help them become more adoptable',
              time: 'Flexible scheduling',
              skills: 'Patience and gentle approach with animals'
            },
            {
              title: 'Administrative Support',
              description: 'Help with paperwork, data entry, and office tasks',
              time: 'Weekdays 10am-4pm',
              skills: 'Basic computer skills'
            },
            {
              title: 'Photography',
              description: 'Take photos of pets to help them get adopted faster',
              time: 'By appointment',
              skills: 'Photography experience and equipment'
            },
            {
              title: 'Event Coordination',
              description: 'Help organize adoption events and fundraisers',
              time: 'Varies by event',
              skills: 'Event planning experience helpful'
            },
            {
              title: 'Foster Support',
              description: 'Support foster families with supplies and guidance',
              time: 'Flexible',
              skills: 'Reliable transportation and communication skills'
            }
          ].map((opportunity, index) => (
            <div key={index} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold text-text-primary mb-2">{opportunity.title}</h3>
              <p className="text-text-secondary text-sm mb-3">{opportunity.description}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2 text-text-secondary">
                  <Calendar className="h-4 w-4" />
                  <span>{opportunity.time}</span>
                </div>
                <div className="flex items-start space-x-2 text-text-secondary">
                  <Users className="h-4 w-4 mt-0.5" />
                  <span>{opportunity.skills}</span>
                </div>
              </div>

              <button className="btn-secondary w-full mt-4">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Current Volunteers */}
      {state.currentView === 'shelter' && (
        <div className="card p-6">
          <h2 className="text-2xl font-semibold text-text-primary mb-6">Current Volunteers</h2>
          
          {state.volunteers.length > 0 ? (
            <div className="space-y-4">
              {state.volunteers.map((volunteer) => (
                <div key={volunteer.volunteerId} className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-text-primary">{volunteer.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-text-secondary">
                        <span>📧 {volunteer.email}</span>
                        <span>📞 {volunteer.phone}</span>
                        <span>🕒 {volunteer.availability}</span>
                      </div>
                      {volunteer.skills && (
                        <p className="text-sm text-text-secondary">
                          <strong>Skills:</strong> {volunteer.skills}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="btn-secondary">Edit</button>
                      <button className="btn-secondary">Contact</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-bg rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-text-secondary" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">No volunteers registered</h3>
              <p className="text-text-secondary">
                Start building your volunteer community by inviting people to join.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Call to Action */}
      {state.currentView === 'adopter' && (
        <div className="card p-8 text-center bg-gradient-to-r from-primary/10 to-accent/10">
          <h2 className="text-2xl font-semibold text-text-primary mb-4">
            Make a Difference Today
          </h2>
          <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
            Every hour you volunteer helps an animal find their forever home. 
            Join our community of dedicated volunteers and be part of something amazing.
          </p>
          <button
            onClick={() => setShowVolunteerForm(true)}
            className="btn-primary text-lg px-8 py-4"
          >
            Start Volunteering
          </button>
        </div>
      )}
    </div>
  )
}