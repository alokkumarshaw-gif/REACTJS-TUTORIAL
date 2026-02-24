import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card';
// import SkeletonCard from './components/SkeletonCard'
import ShimmerCard from './components/ShimmerCard'



const App = () => {

  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
    setUserData(response.data)
  }

  useEffect(function () {
    getData()
  }, [index])


  let printUserData = Array(10)
  .fill(0)
  .map((_, i) => <ShimmerCard key={i} />)



  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {

      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }

  return (
    <div className='bg-black flex flex-col h-screen p-4 text-white'>
      <div className='flex-1 overflow-auto flex flex-wrap gap-4 p-2'>
        {printUserData}
      </div>

      <div className='sticky bottom-0 bg-black flex justify-center gap-6 items-center p-4'>
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setUserData([])
            }
          }}>Prev</button>

        <h4>Page {index}</h4>

        <button
          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
          onClick={() => {
            setUserData([])
            setIndex(index + 1)
          }}>Next</button>
      </div>
    </div>
  )
}

export default App


// import React, { useEffect, useState } from 'react'
// import axios from 'axios'

// const App = () => {

//   const [userData, setUserData] = useState([])
//   const [index, setIndex] = useState(1)

//   const getData = async () => {
//     const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
//     setUserData(response.data)
//   }

//   useEffect(function() {
//     getData()
//   },[index])

//   let printUserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading......</h3>

//   if(userData.length>0){
//     printUserData = userData.map(function (elem,idx) {

//       return <div key={idx}>
//         <a href={elem.url} target='_blank'>
//           <div className='h-40 w-44 bg-white overflow-hidden rounded-xl'>
//            <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
//           </div>
//           <h2 className='font-bold text-lg'>{elem.author}</h2>
//         </a>
//       </div>
//     })
//   }

//   return (
//     <div className='bg-black overflow-auto h-screen p-4 text-white'>
    
//       <div className='flex h-[82%] flex-wrap gap-4 p-2'>
//         {printUserData}
//       </div>

//       <div className='flex justify-center gap-6 items-center p-4'>
//         <button
//          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
//          onClick={() => {
//           if (index>1) {
//             setIndex(index-1)
//             setUserData([])
//           }
//          }}
//          >Prev</button>

//         <button 
//         className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
//         onClick={() => {
//           setUserData([])
//           setIndex(index+1)
//         }}
//         >Next</button>
//       </div>
//     </div>
//   )
// }

// export default App