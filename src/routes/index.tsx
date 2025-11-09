import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  

  return (
    <div className='bg-neutral-900 h-screen flex justify-center'>
        <p>Frontend Grind, will update this soon.</p>      
    </div>
  )
}
