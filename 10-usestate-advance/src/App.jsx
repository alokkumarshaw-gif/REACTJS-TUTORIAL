// // // import React from 'react'
// // // import { useState } from 'react'

// // // const App = () => {

// // //   const [num, setNum] = useState({user:"Alok", age:20})

// // //   const btnClicked = () => {
// // //     const newNum = {...num}
// // //     newNum.user = "Rishav"
// // //     newNum.age = "21"
// // //     setNum(newNum)
// // //   }

// // //   return (
// // //     <div>
// // //       <h1>{num.user},{num.age}</h1>
// // //       <button onClick={btnClicked}>Click</button>
// // //     </div>
// // //   )
// // // }

// // // export default App


// // import React from 'react'
// // import { useState } from 'react'

// // const App = () => {

// //   const [num, setNum] = useState([10,20,30])

// //   const btnClicked = () => {
// //     const newNum = [...num]
// //     newNum.push (49)
  
// //     setNum(newNum)
// //   }

// //   return (
// //     <div>
// //       <h1>{num}</h1>
// //       <button onClick={btnClicked}>Click</button>
// //     </div>
// //   )
// // }

// // export default App


// import React from 'react'
// import { useState } from 'react'

// const App = () => {

//   const [num, setNum] = useState({user:"Alok", age:20})

//   const btnClicked = () => {
//     setNum(prev=> ({...prev, age:20.9}))
//   }

//   return (
//     <div>
//       <h1>{num.user},{num.age}</h1>
//       <button onClick={btnClicked}>Click</button>
//     </div>
//   )
// }

// export default App


import React from 'react'
import { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(10)

  const btnClicked = () => {
    setNum(prev=> (prev+1))
    setNum(prev=> (prev+1))
    setNum(prev=> (prev+1))

    /* setNum(num+1)
       setNum(num+1)     i want to add 3 but this is not add 3 add 1
       setNum(num+1) */
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnClicked}>Click</button>
    </div>
  )
}

export default App
