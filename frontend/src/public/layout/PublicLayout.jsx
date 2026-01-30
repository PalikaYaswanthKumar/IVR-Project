import Navbar from '../../shared/components/Navbar'
import Footer from '../../shared/components/Footer'
import HelpChatWidget from '../../shared/components/HelpChatWidget' // Add this

const PublicLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <Navbar />
      
      {/* Page Content */}
      <main className="flex-grow">
        {children}
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Help Chat Widget (Bottom Right Corner) */}
      <HelpChatWidget />
    </div>
  )
}

export default PublicLayout