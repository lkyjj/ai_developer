import { useState, useRef } from 'react'
import './app.css'

export default function App() {
  const promptRef = useRef(null)
  const [imgUrl, setImgUrl] = useState(null)

  const generateImage = async () => {
    const negative_prompt = 'Blurry, Bad, Bad anatomy, Bad proportions, Deformed, Disconnected limbs, Disfigured, Extra arms, Extra limbs, Extra hands, Fused fingers, Gross proportions, Long neck, Malformed limbs, Mutated, Mutated hands, Mutated limbs, Missing arms, Missing fingers, Poorly drawn hands, Poorly drawn face.'
    const endpoint = '/ali/v1/services/aigc/text2image/image-synthesis'
    const token = await (await fetch('/api/jwt-auth')).text()

    const payload = {
      prompt: promptRef.current.value || '一间有着精致窗户的花店，漂亮的木质门，摆放着花朵',
      negative_prompt,
      model: 'wanx2.1-t2i-turbo',
      aspect_ratio: '1:1'
    }
    const headers = {
      'Authorization': `Bearer sk-843ad9af5b254962bc6cb00415f8770f`,
      'Content-Type': 'application/json',
      'X-DashScope-Async': 'enable'
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    })
    console.log(res);
    
    // const data = await res.json()
    // console.log(data);
    
  }

  return (
    <div className="container">
      <div>
        <label>Prompt:</label>
        <button onClick={generateImage}>生成</button>
        <textarea className="prompt-textarea" ref={promptRef}></textarea>
      </div>
      <div className="output">
        <img src={imgUrl} alt="" />
      </div>
    </div>
  )
}
