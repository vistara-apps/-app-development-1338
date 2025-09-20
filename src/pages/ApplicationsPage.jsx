import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import ProfileCard from '../components/ProfileCard'
import { FileText, CheckCircle, Clock, X } from 'lucide-react'

export default function ApplicationsPage() {
  const { state, actions } = useApp()
  const [selectedApplication, setSelectedApplication] = useState(null)

  const handleApplicationAction = (application) => {
    setSelectedApplication(application)
  }

  const handleStatusUpdate = (appId, newStatus) => {
    actions.updateApplicationStatus(appId, newStatus, `Application ${newStatus} by shelter staff`)
    setSelectedApplication(null)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-600" />
      case 'rejected':
        return <X className="h-5 w-5 text-red-600" />
      default:
        return <FileText className="h-5 w-5 text-text-secondary" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl lg:text-4xl font-bold text-text-primary">
          {state.currentView === 'adopter' ? 'My Applications' : 'Adoption Applications'}
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          {state.currentView === 'adopter' 
            ? 'Track the status of your adoption applications'
            : 'Review and manage adoption applications from potential adopters'
          }
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Applications', value: state.applications.length, color: 'text-primary' },
          { 
            label: 'Pending Review', 
            value: state.applications.filter(app => app.status === 'pending').length,
            color: 'text-yellow-600'
          },
          { 
            label: 'Approved', 
            value: state.applications.filter(app => app.status === 'approved').length,
            color: 'text-green-600'
          },
          { 
            label: 'Average Match Score', 
            value: state.applications.length > 0 
              ? Math.round(state.applications.reduce((sum, app) => sum + app.ai_compatibility_score, 0) / state.applications.length) + '%'
              : '0%',
            color: 'text-accent'
          }
        ].map((stat, index) => (
          <div key={index} className="card p-6 text-center">
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-text-secondary mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Applications List */}
      {state.applications.length > 0 ? (
        <div className="space-y-6">
          {state.applications.map((application) => {
            const pet = state.pets.find(p => p.petId === application.petId)
            
            return (
              <div key={application.appId} className="card p-6">
                <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-6">
                  {/* Pet Info */}
                  {pet && (
                    <div className="flex items-center space-x-4">
                      <img
                        src={pet.image_url}
                        alt={pet.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div>
                        <h3 className="text-lg font-semibold text-text-primary">{pet.name}</h3>
                        <p className="text-text-secondary">{pet.breed} • {pet.age} years</p>
                      </div>
                    </div>
                  )}

                  {/* Application Info */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(application.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                          {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-1 bg-accent/10 px-2 py-1 rounded-full">
                        <span className="text-sm font-medium text-accent">
                          {application.ai_compatibility_score}% Match
                        </span>
                      </div>
                    </div>

                    <div className="text-sm text-text-secondary">
                      Applied on {new Date(application.application_date).toLocaleDateString()}
                    </div>

                    {application.screening_notes && (
                      <div className="text-sm text-text-secondary">
                        <strong>Notes:</strong> {application.screening_notes}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleApplicationAction(application)}
                      className="btn-secondary"
                    >
                      View Details
                    </button>
                    
                    {state.currentView === 'shelter' && application.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleStatusUpdate(application.appId, 'approved')}
                          className="btn-primary bg-green-600 hover:bg-green-700"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(application.appId, 'rejected')}
                          className="btn-secondary text-red-600 hover:text-red-700"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-bg rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="h-12 w-12 text-text-secondary" />
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">No applications found</h3>
          <p className="text-text-secondary">
            {state.currentView === 'adopter' 
              ? 'You haven\'t submitted any adoption applications yet.'
              : 'No adoption applications have been submitted yet.'
            }
          </p>
        </div>
      )}

      {/* Application Detail Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-semibold text-text-primary">Application Details</h2>
                <button
                  onClick={() => setSelectedApplication(null)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">Name</label>
                    <p className="text-text-secondary">{selectedApplication.adopterData?.name || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">Email</label>
                    <p className="text-text-secondary">{selectedApplication.adopterData?.email || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">Phone</label>
                    <p className="text-text-secondary">{selectedApplication.adopterData?.phone || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">Housing</label>
                    <p className="text-text-secondary">{selectedApplication.adopterData?.housing || 'N/A'}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Address</label>
                  <p className="text-text-secondary">{selectedApplication.adopterData?.address || 'N/A'}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Experience</label>
                  <p className="text-text-secondary">{selectedApplication.adopterData?.experience || 'N/A'}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Lifestyle</label>
                  <p className="text-text-secondary">{selectedApplication.adopterData?.lifestyle || 'N/A'}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Other Pets</label>
                  <p className="text-text-secondary">{selectedApplication.adopterData?.otherPets || 'None mentioned'}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Motivation</label>
                  <p className="text-text-secondary">{selectedApplication.adopterData?.motivation || 'N/A'}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-text-primary">AI Compatibility Score:</span>
                    <span className="bg-accent/10 text-accent px-2 py-1 rounded-full text-sm font-medium">
                      {selectedApplication.ai_compatibility_score}%
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-text-primary">Status:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedApplication.status)}`}>
                      {selectedApplication.status.charAt(0).toUpperCase() + selectedApplication.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}