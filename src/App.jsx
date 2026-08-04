import { useState } from 'react'
import { SettingsForm } from './components/SettingsForm'
import type { SettingsFormData } from './validation/settingsSchema'
import './App.css'

function App() {
  const [submittedData, setSubmittedData] = useState<SettingsFormData | null>(null)

  const handleSubmit = (data: SettingsFormData) => {
    console.log('Form submitted:', data)
    setSubmittedData(data)
  }

  return (
    <div className="app">
      <div className="container">
        <h1>Settings</h1>
        <SettingsForm onSubmit={handleSubmit} />

        {submittedData && (
          <div className="success-message" role="status" aria-live="polite">
            <h2>Settings Saved!</h2>
            <pre>{JSON.stringify(submittedData, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
