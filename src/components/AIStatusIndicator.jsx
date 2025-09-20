import React from 'react'
import { Brain, Search, CheckCircle, Clock } from 'lucide-react'

export default function AIStatusIndicator({ variant = 'processing', progress = 0, message = '' }) {
  const variants = {
    matching: {
      icon: Search,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600',
      message: 'AI is analyzing compatibility...'
    },
    processing: {
      icon: Brain,
      bgColor: 'bg-purple-100',
      iconColor: 'text-purple-600',
      message: 'Processing your request...'
    },
    recommendation: {
      icon: CheckCircle,
      bgColor: 'bg-green-100',
      iconColor: 'text-green-600',
      message: 'Match recommendations ready!'
    }
  }

  const config = variants[variant] || variants.processing
  const Icon = config.icon

  return (
    <div className="card p-6 text-center">
      <div className="space-y-4">
        <div className={`w-16 h-16 ${config.bgColor} rounded-full flex items-center justify-center mx-auto`}>
          <Icon className={`h-8 w-8 ${config.iconColor}`} />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-text-primary">
            {variant === 'matching' && 'Finding Perfect Matches'}
            {variant === 'processing' && 'AI Processing'}
            {variant === 'recommendation' && 'Recommendations Ready'}
          </h3>
          
          <p className="text-text-secondary">
            {message || config.message}
          </p>
        </div>

        {progress > 0 && (
          <div className="w-full bg-border rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {variant === 'matching' && (
          <div className="flex items-center justify-center space-x-2 text-sm text-text-secondary">
            <Clock className="h-4 w-4" />
            <span>This usually takes 2-3 seconds</span>
          </div>
        )}
      </div>
    </div>
  )
}