import React from 'react'

const App = () => {
    
    localStorage.clear()
    sessionStorage.clear()

    localStorage.setItem("user","Alok")
    localStorage.setItem("age","20")

    const user = localStorage.getItem("user")
    console.log(user);

    const age = localStorage.getItem("age")
    console.log(age);

    localStorage.removeItem("age")

    const naam ={
        username:"Alok Kumar",
        age:20,
        city:"Lalganj"
    }
    
    localStorage.setItem("naam",JSON.stringify(naam))

    const name = JSON.parse(localStorage.getItem("naam"))
    console.log(name);
    

  return (
    <div>
      App
    </div>
  )
}

export default App
