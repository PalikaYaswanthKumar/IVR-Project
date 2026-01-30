import axios from 'axios'

export const helpChatService = {
  // Get FAQ answers from backend
  async getHelpResponse(message) {
    try {
      const response = await axios.post('/api/help/chat', {
        message,
        timestamp: new Date().toISOString()
      })
      return response.data
    } catch (error) {
      console.error('Help chat service error:', error)
      // Fallback responses if backend fails
      return {
        success: false,
        answer: "I apologize, but I'm having trouble connecting to our help database. Please try again in a moment or contact our support team directly.",
        suggestedQuestions: [
          "What are your clinic hours?",
          "How do I book an appointment?",
          "Where is your location?",
          "What payment methods do you accept?"
        ]
      }
    }
  },

  // Get popular FAQ questions from backend
  async getPopularQuestions() {
    try {
      const response = await axios.get('/api/help/popular-questions')
      return response.data
    } catch (error) {
      console.error('Error fetching popular questions:', error)
      return {
        success: false,
        questions: [
          "What are your clinic hours?",
          "How do I book an appointment?",
          "Where are you located?",
          "What services do you offer?",
          "Do you accept insurance?"
        ]
      }
    }
  },

  // Submit feedback about the help response
  async submitFeedback(messageId, wasHelpful, feedback = '') {
    try {
      const response = await axios.post('/api/help/feedback', {
        messageId,
        wasHelpful,
        feedback,
        timestamp: new Date().toISOString()
      })
      return response.data
    } catch (error) {
      console.error('Error submitting feedback:', error)
      return { success: false }
    }
  }
}