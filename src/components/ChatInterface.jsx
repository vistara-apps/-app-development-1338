import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User } from 'lucide-react'

export default function ChatInterface({ variant = 'agent_support', petData = null }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: variant === 'agent_support' 
        ? `Hi! I'm here to help you with ${petData ? `questions about ${petData.name}` : 'your pet adoption journey'}. What would you like to know?`
        : 'Welcome to our support chat. How can I assist you today?',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()
    
    if (petData && variant === 'agent_support') {
      if (lowerMessage.includes('behavior') || lowerMessage.includes('training')) {
        return `Based on ${petData.name}'s profile as a ${petData.breed}, here are some training tips: ${petData.temperament_tags?.includes('Trainable') ? 'This breed is known to be highly trainable. Start with basic commands and positive reinforcement.' : 'Patience and consistency are key. Consider professional training if needed.'}`
      }
      
      if (lowerMessage.includes('care') || lowerMessage.includes('food')) {
        return `For ${petData.name}'s care: As a ${petData.size.toLowerCase()} ${petData.species.toLowerCase()}, they'll need appropriate food portions and regular exercise. ${petData.temperament_tags?.includes('Active') ? 'This pet needs plenty of daily exercise and mental stimulation.' : 'Moderate exercise should be sufficient.'}`
      }
      
      if (lowerMessage.includes('health') || lowerMessage.includes('medical')) {
        return `${petData.name}'s health info: ${petData.medical_history}. Regular vet checkups are important, especially during the first few months after adoption.`
      }
    }
    
    // General responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! I'm here to help with any questions about pet adoption. What would you like to know?"
    }
    
    if (lowerMessage.includes('application') || lowerMessage.includes('apply')) {
      return "The application process typically takes 2-3 business days. You'll need to provide references, housing information, and complete our compatibility assessment."
    }
    
    if (lowerMessage.includes('fee') || lowerMessage.includes('cost')) {
      return "Adoption fees vary by pet and include vaccinations, spaying/neutering, and microchipping. Contact the shelter directly for specific fee information."
    }
    
    return "I understand your question. For detailed information, I'd recommend speaking with one of our adoption specialists who can provide personalized guidance based on your specific situation."
  }

  const handleSend = async () => {
    if (!inputValue.trim()) return

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: generateResponse(inputValue),
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="card h-[500px] flex flex-col">
      {/* Header */}
      <div className="border-b border-border p-4">
        <h3 className="text-lg font-semibold text-text-primary">
          {variant === 'agent_support' ? 'Pet Support Assistant' : 'Support Chat'}
        </h3>
        {petData && (
          <p className="text-sm text-text-secondary">
            Getting help with {petData.name}
          </p>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`flex max-w-[80%] space-x-2 ${
                message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.type === 'user' ? 'bg-primary' : 'bg-accent/20'
              }`}>
                {message.type === 'user' ? (
                  <User className="h-4 w-4 text-white" />
                ) : (
                  <Bot className="h-4 w-4 text-accent" />
                )}
              </div>
              
              <div
                className={`rounded-lg p-3 ${
                  message.type === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-bg text-text-primary'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className={`text-xs mt-1 ${
                  message.type === 'user' ? 'text-primary-100' : 'text-text-secondary'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex max-w-[80%] space-x-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-accent/20">
                <Bot className="h-4 w-4 text-accent" />
              </div>
              <div className="bg-bg text-text-primary rounded-lg p-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-border p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 input"
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            className="btn-primary px-4"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}