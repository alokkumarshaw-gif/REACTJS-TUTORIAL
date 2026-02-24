import React, { useState } from 'react'

const Card = (props) => {

  const [loaded, setLoaded] = useState(false)

  return (
    <div className="animate-fadeIn">
      <a href={props.elem.url} target="_blank" rel="noreferrer">

        <div className="h-40 w-44 overflow-hidden rounded-xl">

          <img
            src={props.elem.download_url}
            alt=""
            onLoad={() => setLoaded(true)}
            className={`
              h-full w-full object-cover
              transition-all duration-700
              ${loaded ? 'blur-0 scale-100' : 'blur-lg scale-110'}
            `}
          />

        </div>

        <h2 className="font-bold text-lg">
          {props.elem.author}
        </h2>

      </a>
    </div>
  )
}

export default Card





// import React from 'react'

// const Card = (props) => {
    
//     return (
//         <div>
//             <a href={props.elem.url} target='_blank'>
//                 <div className='h-40 w-44 overflow-hidden rounded-xl'>
//                     <img className='h-full w-full object-cover' src={props.elem.download_url} alt="" />
//                 </div>
//                 <h2 className='font-bold text-lg'>{props.elem.author}</h2>
//             </a >
//         </div>
//     )
// }

// export default Card


