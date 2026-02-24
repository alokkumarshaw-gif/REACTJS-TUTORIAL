import React from 'react'

const App = () => {

  // function btnClicked() {
  //   console.log('button was clicked');
  // }
  return (
    <div>
      {/* <button onClick={function () {
        console.log('hello guys');
        
      }}>click me</button> */}

      {/* <button onClick={()=> {
        console.log('button clicked');
        
      }}>click here</button> */}

      {/* <input onChange={() => {
        console.log('User is typing');
        
      }} type="text" placeholder='Enter Name' /> */}

      <input onChange={function(elem){
        console.log(elem.target.value);
        
      }} type="text" placeholder='Enter Name' />
    </div>
  )
}

export default App
