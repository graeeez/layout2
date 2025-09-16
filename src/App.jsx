import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  return (
<div className="green-box">
      <div className="blue-top">
        <div className="row">
          <div className="peach"></div>

          <div className="peach">
            <div className="red">
              <div className="pink-left"></div>
              <div className="pink-right"></div>
            </div>
          </div>

          <div className="peach"></div>
        </div>
      </div>

      <div className="mid-row">
        <div className="bpink"></div>
        <div className="right-col">
          <div className="spink"></div>
          <div className="spink"></div>
        </div>
      </div>

      <div className="blue-bot">
        <div className="row1">
          <div className="purple"></div>
          <div className="speach"></div>
          <div className="speach"></div>
          <div className="purple"></div>
        </div>
      </div>
    </div>
  );
}

export default App;