import { useState } from 'react'
import './App.css'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />

      <main
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '50px 20px',
          textAlign: 'center',
          minHeight: '70vh',
        }}
      >
        <h1 style={{ color: '#dc2626', fontSize: '42px' }}>
          BloodCare 🩸
        </h1>

        <p style={{ fontSize: '18px', color: '#475569' }}>
          Find blood donors and help people in emergencies.
        </p>

        <button
          type="button"
          onClick={() => setCount(count + 1)}
          style={{
            marginTop: '24px',
            padding: '12px 20px',
            border: 'none',
            borderRadius: '8px',
            background: '#dc2626',
            color: 'white',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          Donations supported: {count}
        </button>
      </main>

      <Footer />
    </>
  )
}

export default App