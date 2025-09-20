import React from 'react'
import { Heart, Star, MapPin, Calendar, User } from 'lucide-react'

export default function ProfileCard({ variant = 'pet', data, onAction, actionLabel = 'View Details' }) {
  if (variant === 'pet') {
    return (
      <div className="card p-6 hover:shadow-lg transition-shadow animate-fade-in">
        <div className="aspect-w-16 aspect-h-9 mb-4">
          <img
            src={data.image_url}
            alt={data.name}
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>
        
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold text-text-primary">{data.name}</h3>
              <p className="text-text-secondary">{data.breed} • {data.age} years old</p>
            </div>
            {data.aiCompatibilityScore && (
              <div className="flex items-center space-x-1 bg-accent/10 px-2 py-1 rounded-full">
                <Star className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-accent">{data.aiCompatibilityScore}%</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {data.temperament_tags?.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-text-secondary text-sm line-clamp-2">{data.notes}</p>

          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center space-x-1 text-text-secondary text-sm">
              <MapPin className="h-4 w-4" />
              <span>{data.size} • {data.sex}</span>
            </div>
            
            <button
              onClick={() => onAction?.(data)}
              className="btn-primary"
            >
              {actionLabel}
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'adopter') {
    return (
      <div className="card p-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-text-primary">{data.name}</h3>
                <p className="text-text-secondary">{data.email}</p>
              </div>
              {data.ai_compatibility_score && (
                <div className="flex items-center space-x-1 bg-accent/10 px-2 py-1 rounded-full">
                  <Star className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium text-accent">{data.ai_compatibility_score}%</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-4 text-sm text-text-secondary">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Applied {new Date(data.application_date).toLocaleDateString()}</span>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                data.status === 'approved' ? 'bg-green-100 text-green-800' :
                data.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {data.status.charAt(0).toUpperCase() + data.status.slice(1)}
              </div>
            </div>

            {data.notes && (
              <p className="text-text-secondary text-sm">{data.notes}</p>
            )}

            {onAction && (
              <div className="pt-2">
                <button onClick={() => onAction(data)} className="btn-secondary">
                  {actionLabel}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'shelter') {
    return (
      <div className="card p-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold text-text-primary">{data.name}</h3>
              <p className="text-text-secondary">{data.mission_statement}</p>
            </div>
          </div>

          <div className="space-y-2 text-sm text-text-secondary">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>{data.address}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>📧</span>
              <a href={`mailto:${data.contact_email}`} className="hover:text-primary">
                {data.contact_email}
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <span>📞</span>
              <a href={`tel:${data.contact_phone}`} className="hover:text-primary">
                {data.contact_phone}
              </a>
            </div>
          </div>

          {onAction && (
            <div className="pt-4">
              <button onClick={() => onAction(data)} className="btn-primary">
                {actionLabel}
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return null
}