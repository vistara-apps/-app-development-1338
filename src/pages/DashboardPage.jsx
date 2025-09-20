import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { BarChart3, Users, Heart, TrendingUp, Calendar, Star } from 'lucide-react'

export default function DashboardPage() {
  const { state } = useApp()
  const [timeRange, setTimeRange] = useState('month')

  const stats = [
    {
      title: 'Total Pets',
      value: state.pets.length,
      change: '+12%',
      trend: 'up',
      icon: Heart,
      color: 'text-primary'
    },
    {
      title: 'Applications',
      value: state.applications.length,
      change: '+23%',
      trend: 'up',
      icon: Users,
      color: 'text-accent'
    },
    {
      title: 'Avg Match Score',
      value: state.applications.length > 0 
        ? Math.round(state.applications.reduce((sum, app) => sum + app.ai_compatibility_score, 0) / state.applications.length) + '%'
        : '0%',
      change: '+5%',
      trend: 'up',
      icon: Star,
      color: 'text-green-600'
    },
    {
      title: 'Active Volunteers',
      value: state.volunteers.length,
      change: '+8%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600'
    }
  ]

  const recentActivity = [
    { type: 'application', message: 'New application for Buddy', time: '2 hours ago' },
    { type: 'volunteer', message: 'Sarah Johnson registered as volunteer', time: '4 hours ago' },
    { type: 'adoption', message: 'Luna was successfully adopted!', time: '1 day ago' },
    { type: 'ai_match', message: 'AI generated 5 new matches', time: '2 days ago' }
  ]

  const getActivityIcon = (type) => {
    switch (type) {
      case 'application':
        return '📋'
      case 'volunteer':
        return '🙋‍♀️'
      case 'adoption':
        return '🎉'
      case 'ai_match':
        return '🤖'
      default:
        return '📌'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold text-text-primary">
            Shelter Dashboard
          </h1>
          <p className="text-lg text-text-secondary mt-2">
            Monitor your organization's adoption activities and performance
          </p>
        </div>

        <div className="mt-4 lg:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-secondary">{stat.title}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
              
              <div className="flex items-center mt-4">
                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                <span className="text-sm text-text-secondary ml-1">vs last {timeRange}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Application Status Chart */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Application Status</h3>
          
          <div className="space-y-4">
            {[
              { status: 'Pending', count: state.applications.filter(app => app.status === 'pending').length, color: 'bg-yellow-500' },
              { status: 'Approved', count: state.applications.filter(app => app.status === 'approved').length, color: 'bg-green-500' },
              { status: 'Rejected', count: state.applications.filter(app => app.status === 'rejected').length, color: 'bg-red-500' }
            ].map((item, index) => {
              const percentage = state.applications.length > 0 ? (item.count / state.applications.length) * 100 : 0
              return (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-text-primary">{item.status}</span>
                    <span className="text-sm text-text-secondary">{item.count} ({Math.round(percentage)}%)</span>
                  </div>
                  <div className="w-full bg-border rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${item.color}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* AI Performance */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-6">AI Matching Performance</h3>
          
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent">95%</div>
              <div className="text-text-secondary">Average Match Accuracy</div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">High Compatibility (90%+)</span>
                <span className="text-sm font-medium text-text-primary">67%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Good Compatibility (70-89%)</span>
                <span className="text-sm font-medium text-text-primary">28%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Fair Compatibility (50-69%)</span>
                <span className="text-sm font-medium text-text-primary">5%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Recent Activity</h3>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="text-xl">{getActivityIcon(activity.type)}</div>
                <div className="flex-1">
                  <p className="text-sm text-text-primary">{activity.message}</p>
                  <p className="text-xs text-text-secondary">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="btn-secondary w-full mt-4">
            View All Activity
          </button>
        </div>

        {/* Quick Actions */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Quick Actions</h3>
          
          <div className="space-y-3">
            <button className="btn-primary w-full justify-start">
              Add New Pet
            </button>
            <button className="btn-secondary w-full justify-start">
              Review Applications
            </button>
            <button className="btn-secondary w-full justify-start">
              Generate AI Matches
            </button>
            <button className="btn-secondary w-full justify-start">
              Export Reports
            </button>
            <button className="btn-secondary w-full justify-start">
              Manage Volunteers
            </button>
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-6">Performance Insights</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-2xl font-bold text-green-800">23%</div>
            <div className="text-sm text-green-600">Faster adoption times</div>
            <div className="text-xs text-green-500 mt-1">vs previous period</div>
          </div>
          
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-2xl font-bold text-blue-800">89%</div>
            <div className="text-sm text-blue-600">Adopter satisfaction</div>
            <div className="text-xs text-blue-500 mt-1">based on follow-ups</div>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="text-2xl font-bold text-purple-800">12%</div>
            <div className="text-sm text-purple-600">Return rate reduction</div>
            <div className="text-xs text-purple-500 mt-1">thanks to AI matching</div>
          </div>
        </div>
      </div>
    </div>
  )
}