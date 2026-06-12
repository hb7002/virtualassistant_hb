import React, { useContext } from 'react'
import "./App.css";
import bani from "./assets/ai.png"
import { CiMicrophoneOn } from "react-icons/ci";
import { datacontext } from './context/usercontext';
import spk from "./assets/speak.gif"
import aigif from "./assets/aivoice.gif"
function App() {
  let {recognition,speaking,setspeaking,recotext,aires} = useContext(datacontext)
  
  return (
    <div className="main">
      <img src={bani} alt="" id='bot' />
      <div className='va' >I am Bani ,Your virtual assistant</div>
      {!speaking ? <button onClick={()=>{
      recognition.start()
      setspeaking(true)
    }} className="but">click here <CiMicrophoneOn /></button>
    :
    <div className='end' >
      {!aires?<img src={spk} alt="" id='gg' />
      :
      <img src={aigif} alt="" id='aii' />
      }
      <h2>{recotext}</h2>
    </div>
    }
    
    </div>
  )
}

export default App