import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import prism from "prismjs"
import axios from "axios"
import Markdown from "react-markdown"
import EditorModule from "react-simple-code-editor"
const Editor = EditorModule.default ?? EditorModule
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
 const [code, setCode] = useState(`function sum(){
               return 1+1;
             }`)
  const [review, setReview] = useState(``)

  useEffect(()=>{
    prism.highlightAll()
  })

async function reviewCode(){
const response= await axios.post("http://localhost:3000/ai/get-response",{code})
setReview(response.data)
}

  return (
    <>
    <main>
      <div className="left">
        <div className="code">
        <Editor
        value={code}
        onValueChange={code=>setCode(code)}
        highlight={code=>prism.highlight(code, prism.languages.javascript, "javascript")}
        padding={10}
        style={{
          fontFamily:'"Fira code", "Fira Mono",monospace ',
          fontSize:18,
          border:"1ps solid #ddd",
          borderRadius:"5px",
          height:"100%",
          width:"100%",
          color:"white"
        }}
        
        />

        </div>
        <div onClick={reviewCode} className="review-button" >Review</div>
      </div>
      <div className="right"><Markdown>{review}</Markdown></div>
    </main>
    </>
  )
}

export default App
