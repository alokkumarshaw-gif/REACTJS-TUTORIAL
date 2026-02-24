//1//
// import React from 'react'

// const App = () => {

//   let a = 20;

//   function changeA() {
//     console.log(a);
//     a++
//     console.log(a);
//   }

//   return (
//     <div>
//       <h1>Value of a is {a}</h1>
//       <button onClick={changeA}>Click</button>
//     </div>
//   )
// }

// export default App


//2//
// import React, { useState } from 'react'

// const App = () => {

//   const [num, setNum] = useState(10)

//   function changeNum() {
//     setNum(30)
//   }
//   return (
//     <div>
//       <h1>Value of num is {num}</h1>
//       <button onClick={changeNum}>click</button>
//     </div>
//   )
// }

// export default App


//3//
import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)

  function increaseNum() {
    setNum(num+1)
  }
function decreaseNum() {
    setNum(num-1)
  }

  function jump5Num() {
    setNum(num+5)
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaseNum}>increase</button>
      <button onClick={decreaseNum}>decrease</button>
      <button onClick={jump5Num}>increase by 5</button>
    </div>
  )
}

export default App
