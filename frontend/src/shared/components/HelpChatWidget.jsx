import React, { useState, useEffect, useRef, useContext } from 'react'
import { helpChatService } from '../../services/helpChat.service'
import { AppContext } from '../../context/AppContext'

const HelpChatWidget = () => {
  const { backendUrl } = useContext(AppContext)
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [popularQuestions, setPopularQuestions] = useState([])
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  // Initial welcome message
  const initialMessage = {
    id: Date.now(),
    text: "👋 Hello! Welcome to [Your Clinic Name] Support.\n\nI can help you with:\n• Clinic hours & appointments\n• Doctor information\n• Services & treatments\n• Insurance & payments\n• Location & directions\n\nHow can I assist you today?",
    sender: 'bot',
    timestamp: new Date().toISOString(),
    type: 'welcome'
  }

  // Initialize with welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([initialMessage])
    }
  }, [])

  // Fetch popular questions on mount
  useEffect(() => {
    fetchPopularQuestions()
  }, [])

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const fetchPopularQuestions = async () => {
    try {
      const data = await helpChatService.getPopularQuestions()
      if (data.success && data.questions) {
        setPopularQuestions(data.questions.slice(0, 6))
      }
    } catch (error) {
      console.error('Failed to fetch popular questions:', error)
    }
  }

  const handleSend = async () => {
    if (!inputText.trim() || isTyping) return

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date().toISOString()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsTyping(true)

    try {
      // Call backend API for response
      const response = await helpChatService.getHelpResponse(inputText)
      
      const botMessage = {
        id: Date.now() + 1,
        text: response.answer || "I'm sorry, I couldn't find an answer to that question. Please contact our support team at [Phone Number] or visit our clinic directly.",
        sender: 'bot',
        timestamp: new Date().toISOString(),
        wasHelpful: null // For feedback
      }

      setMessages(prev => [...prev, botMessage])
      
      // Update popular questions if provided in response
      if (response.suggestedQuestions) {
        setPopularQuestions(response.suggestedQuestions.slice(0, 6))
      }
      
    } catch (error) {
      console.error('Error getting help response:', error)
      
      const errorMessage = {
        id: Date.now() + 1,
        text: "⚠️ Sorry, I'm having trouble connecting right now. You can:\n1. Call us: [Clinic Phone]\n2. Email: [Clinic Email]\n3. Visit: [Clinic Address]\n\nPlease try again later.",
        sender: 'bot',
        timestamp: new Date().toISOString()
      }
      
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  const handleQuickQuestion = async (question) => {
    setInputText(question)
    // Small delay to show question in input field
    setTimeout(() => {
      const event = { preventDefault: () => {} }
      handleSend()
    }, 100)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleFeedback = async (messageId, wasHelpful) => {
    try {
      await helpChatService.submitFeedback(messageId, wasHelpful)
      
      // Update message with feedback
      setMessages(prev => prev.map(msg => 
        msg.id === messageId 
          ? { ...msg, wasHelpful }
          : msg
      ))
    } catch (error) {
      console.error('Error submitting feedback:', error)
    }
  }

  const clearChat = () => {
    setMessages([initialMessage])
  }

  return (
    <>
      {/* Chat Toggle Button - Bottom Right Corner */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
          isOpen 
            ? 'bg-cyan-600 hover:bg-cyan-700 transform rotate-90' 
            : 'bg-teal-600 hover:bg-teal-700 shadow-lg hover:shadow-xl'
        }`}
        aria-label="Clinic Help Assistant"
        title="Need help? Ask our support assistant"
      >
        {isOpen ? (
          <span className="text-white text-2xl font-bold">✕</span>
        ) : (
          <div className="relative">
            {/* Changed icon to support/help icon */}
            <svg 
              className="w-6 h-6 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" 
              />
            </svg>
            {/* Notification dot */}
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-96 max-w-[calc(100vw-3rem)] h-[500px] max-h-[70vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-gray-200">
          
          {/* Chat Header - Updated */}
          <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <svg 
                    className="w-6 h-6 text-white" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" 
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Clinic Support</h3>
                  <p className="text-xs opacity-90">Connected to clinic database</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={clearChat}
                  className="text-white hover:bg-white/20 p-2 rounded-full transition"
                  title="Start new conversation"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20 p-2 rounded-full transition"
                  aria-label="Close support chat"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-grow overflow-y-auto p-4 bg-gray-50 chat-scrollbar">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`mb-4 message-slide ${msg.sender === 'user' ? 'text-right' : ''}`}
              >
                <div
                  className={`inline-block max-w-[85%] rounded-2xl p-3 ${
                    msg.sender === 'user'
                      ? 'bg-teal-600 text-white rounded-br-none shadow'
                      : 'bg-white text-gray-800 shadow-sm rounded-bl-none border border-gray-100'
                  }`}
                >
                  {/* Format text with line breaks */}
                  {msg.text.split('\n').map((line, i) => (
                    <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>
                  ))}
                  
                  {/* Timestamp */}
                  <div className={`text-xs mt-2 ${msg.sender === 'user' ? 'text-white/70' : 'text-gray-500'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>

                  {/* Feedback buttons for bot messages */}
                  {msg.sender === 'bot' && msg.type !== 'welcome' && (
                    <div className="mt-3 pt-2 border-t border-gray-200">
                      <p className="text-xs text-gray-500 mb-1">Did this answer your question?</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleFeedback(msg.id, true)}
                          className={`text-xs px-3 py-1 rounded-full ${
                            msg.wasHelpful === true
                              ? 'bg-teal-100 text-teal-700 border border-teal-300'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          👍 Yes, thanks
                        </button>
                        <button
                          onClick={() => handleFeedback(msg.id, false)}
                          className={`text-xs px-3 py-1 rounded-full ${
                            msg.wasHelpful === false
                              ? 'bg-red-100 text-red-700 border border-red-300'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          👎 Need more help
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="mb-4 message-slide">
                <div className="inline-block bg-white rounded-2xl p-3 shadow-sm rounded-bl-none border border-gray-100">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    <span className="text-sm text-gray-500 ml-2">Checking clinic database...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions - Updated Content */}
          {popularQuestions.length > 0 && (
            <div className="px-4 pt-3 pb-2 border-t border-gray-200 bg-white">
              <p className="text-xs text-gray-500 mb-2 font-medium">Common questions:</p>
              <div className="flex flex-wrap gap-2">
                {popularQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="text-xs bg-teal-50 hover:bg-teal-100 text-teal-700 px-3 py-1.5 rounded-full transition border border-teal-100"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area - Updated */}
          <div className="border-t border-gray-300 p-3 bg-white">
            <div className="flex items-center gap-2">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about appointments, doctors, hours, etc..."
                className="flex-grow border border-gray-300 rounded-xl p-3 resize-none focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                rows="1"
                disabled={isTyping}
                style={{ minHeight: '44px', maxHeight: '100px' }}
              />
              <button
                onClick={handleSend}
                disabled={!inputText.trim() || isTyping}
                className="bg-teal-600 text-white p-3 rounded-xl hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-gray-500 text-center mt-2 flex items-center justify-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Answers from clinic knowledge base
            </p>
          </div>

          {/* Footer - Updated */}
          <div className="px-4 py-2 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Secure & confidential
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Official clinic support
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default HelpChatWidget