import { createFileRoute } from '@tanstack/react-router'
import Hero from '@/components/Hero'

export const Route = createFileRoute('/')({ component: App })

function App() {
  

  return (
    <div className='bg-neutral-900 h-screen flex justify-center'>
      <div className='absolute top-0 w-full bg-linear-to-b from-primary to-transparent h-70'></div>
      <div className='z-10'>
        <Hero />
      </div>
    </div>
  )
}
