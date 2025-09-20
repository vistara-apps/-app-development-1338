import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const AppContext = createContext()

const initialState = {
  user: null,
  pets: [],
  applications: [],
  organizations: [],
  volunteers: [],
  behaviorLogs: [],
  currentView: 'adopter', // adopter, shelter, admin
  loading: false,
  error: null
}

// Sample data for demonstration
const sampleData = {
  pets: [
    {
      petId: '1',
      shelterId: '1',
      name: 'Buddy',
      species: 'Dog',
      breed: 'Golden Retriever',
      age: 3,
      sex: 'Male',
      size: 'Large',
      temperament_tags: ['Friendly', 'Active', 'Good with kids'],
      medical_history: 'Up to date on vaccinations',
      notes: 'Loves playing fetch and swimming',
      image_url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400',
      adoption_status: 'Available',
      aiCompatibilityScore: 95
    },
    {
      petId: '2',
      shelterId: '1',
      name: 'Luna',
      species: 'Cat',
      breed: 'Domestic Shorthair',
      age: 2,
      sex: 'Female',
      size: 'Medium',
      temperament_tags: ['Calm', 'Independent', 'Affectionate'],
      medical_history: 'Spayed, vaccinated',
      notes: 'Enjoys quiet environments and sunbathing',
      image_url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400',
      adoption_status: 'Available',
      aiCompatibilityScore: 88
    },
    {
      petId: '3',
      shelterId: '1',
      name: 'Max',
      species: 'Dog',
      breed: 'Border Collie',
      age: 4,
      sex: 'Male',
      size: 'Medium',
      temperament_tags: ['Intelligent', 'High energy', 'Trainable'],
      medical_history: 'Healthy, all vaccinations current',
      notes: 'Needs an active family, excellent with training',
      image_url: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=400',
      adoption_status: 'Available',
      aiCompatibilityScore: 92
    }
  ],
  organizations: [
    {
      orgId: '1',
      name: 'Happy Tails Rescue',
      address: '123 Pet Street, Animal City, AC 12345',
      contact_email: 'info@happytails.org',
      contact_phone: '(555) 123-PETS',
      website: 'www.happytails.org',
      mission_statement: 'Finding loving homes for abandoned and rescued animals'
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_VIEW':
      return { ...state, currentView: action.payload }
    case 'LOAD_SAMPLE_DATA':
      return { 
        ...state, 
        pets: sampleData.pets,
        organizations: sampleData.organizations,
        loading: false 
      }
    case 'ADD_APPLICATION':
      return {
        ...state,
        applications: [...state.applications, action.payload]
      }
    case 'UPDATE_APPLICATION':
      return {
        ...state,
        applications: state.applications.map(app =>
          app.appId === action.payload.appId ? action.payload : app
        )
      }
    case 'ADD_BEHAVIOR_LOG':
      return {
        ...state,
        behaviorLogs: [...state.behaviorLogs, action.payload]
      }
    case 'ADD_VOLUNTEER':
      return {
        ...state,
        volunteers: [...state.volunteers, action.payload]
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    // Load sample data on app start
    dispatch({ type: 'LOAD_SAMPLE_DATA' })
  }, [])

  const actions = {
    setLoading: (loading) => dispatch({ type: 'SET_LOADING', payload: loading }),
    setError: (error) => dispatch({ type: 'SET_ERROR', payload: error }),
    setUser: (user) => dispatch({ type: 'SET_USER', payload: user }),
    setView: (view) => dispatch({ type: 'SET_VIEW', payload: view }),
    
    submitApplication: async (petId, adopterData) => {
      const application = {
        appId: uuidv4(),
        petId,
        adopterId: uuidv4(),
        application_date: new Date().toISOString(),
        status: 'pending',
        screening_notes: '',
        ai_compatibility_score: Math.floor(Math.random() * 20) + 80, // 80-100
        adopterData
      }
      dispatch({ type: 'ADD_APPLICATION', payload: application })
      return application
    },

    updateApplicationStatus: (appId, status, notes = '') => {
      const updatedApp = state.applications.find(app => app.appId === appId)
      if (updatedApp) {
        dispatch({ 
          type: 'UPDATE_APPLICATION', 
          payload: { ...updatedApp, status, screening_notes: notes }
        })
      }
    },

    addBehaviorLog: (petId, description, notes = '') => {
      const log = {
        logId: uuidv4(),
        petId,
        log_date: new Date().toISOString(),
        behavior_description: description,
        notes,
        trainer_recommendations: ''
      }
      dispatch({ type: 'ADD_BEHAVIOR_LOG', payload: log })
      return log
    },

    addVolunteer: (volunteerData) => {
      const volunteer = {
        volunteerId: uuidv4(),
        userId: uuidv4(),
        orgId: '1',
        ...volunteerData,
        tasks_assigned: []
      }
      dispatch({ type: 'ADD_VOLUNTEER', payload: volunteer })
      return volunteer
    }
  }

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}