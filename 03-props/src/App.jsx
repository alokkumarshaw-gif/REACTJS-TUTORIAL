import React from 'react'
import Card from './components/card'
const App = () => {
  return (
    <div className='parent'>
     <Card user="Alok Kumar" img='https://plus.unsplash.com/premium_photo-1723600963961-54f108d6ef78?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8' />
     <Card user="Sonu Shaw" img='https://images.unsplash.com/photo-1766546407207-4b2a236edda6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxM3x8fGVufDB8fHx8fA%3D%3D' />
     <Card user="Anshu Raj" img='https://plus.unsplash.com/premium_photo-1673002094029-7b23531aa342?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' />
     <Card user="Shaw ji" img='https://images.unsplash.com/photo-1765871319901-0aaafe3f1a2a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDExfEZ6bzN6dU9ITjZ3fHxlbnwwfHx8fHw%3D' />
    </div>
  )
}

export default App
 