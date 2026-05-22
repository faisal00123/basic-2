import React from 'react'
import { Modal } from './components/Modal'
import { Sidebar } from './components/Sidebar'
import { Accordion } from './components/Accordion'

export default function App() {
  const [modalOpen, setModalOpen] = React.useState(false)
  const [sidebarOpen, setSidebarOpen] = React.useState(false)

  const accordionItems = [
    {
      id: '1',
      title: 'What is Framer Motion?',
      content: 'Framer Motion is a production-ready motion library for React that makes creating animations easy and powerful.'
    },
    {
      id: '2',
      title: 'How to use these components?',
      content: 'Import the components from the components directory and use them in your React application. Each component is fully typed with TypeScript.'
    },
    {
      id: '3',
      title: 'Customization',
      content: 'Each component accepts props to customize its behavior. Check the component source code for all available props.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Animated UI Components</h1>
        
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Modal</h2>
            <button
              onClick={() => setModalOpen(true)}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              Open Modal
            </button>
            <Modal
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
              title="Example Modal"
            >
              <p className="mb-4">This is an animated modal component built with Framer Motion.</p>
              <p>It features smooth enter/exit animations with a spring effect.</p>
            </Modal>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Sidebar</h2>
            <button
              onClick={() => setSidebarOpen(true)}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
            >
              Open Sidebar
            </button>
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)}>
              <nav className="space-y-2">
                <a href="#" className="block py-2 px-3 rounded hover:bg-gray-100">Dashboard</a>
                <a href="#" className="block py-2 px-3 rounded hover:bg-gray-100">Profile</a>
                <a href="#" className="block py-2 px-3 rounded hover:bg-gray-100">Settings</a>
                <a href="#" className="block py-2 px-3 rounded hover:bg-gray-100">Logout</a>
              </nav>
            </Sidebar>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Accordion</h2>
            <Accordion items={accordionItems} defaultOpen={['1']} />
          </div>
        </div>
      </div>
    </div>
  )
}