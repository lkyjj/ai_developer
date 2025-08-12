import React, { useState, useRef } from 'react'

export default function App() {
  const [status, setStatus] = useState('ready')
  const audioRef = useRef(null)
  const [inputText, setInputText] = useState('')

  function createBlobUrl(base64AudioData) {
    let byteArrays = []
    let byteCharacters = atob(base64AudioData)
    for (let offset = 0; offset < byteCharacters.length; offset++) {
      let byteArray = byteCharacters.charCodeAt(offset)
      byteArrays.push(byteArray)
    }
    let blob = new Blob([new Uint8Array(byteArrays)], { type: 'audio/mp3' })
    // console.log(URL.createObjectURL(blob));
    
    return URL.createObjectURL(blob)
    
  }

  const generateAudio = async () => {
    const token = import.meta.env.VITE_ACCESS_TOKEN
    const appId = import.meta.env.VITE_APP_ID
    const clusterId = import.meta.env.VITE_CLUSTER_ID
    const voiceName = 'zh_male_shenyeboke_moon_bigtts'

    const endpoint = '/tts/api/v1/tts'
    const headers = {
      Authorization: `Bearer;${token}`,
      'Content-Type': 'application/json',
    }
    const payload = {
      app: {
        appid: appId,
        token,
        cluster: clusterId,
      },
      user: {
        uid: 'wn'
      },
      audio: {
        voice_type: voiceName,
        encoding: 'ogg_opus',
        speed_ratio: 1.0,
        emotion: 'happy',
      },
      request: {
        reqid: Math.random().toString(36).substring(7),
        text: inputText,
        text_type: 'plain',
        operation: 'query'
      }
    }

    setStatus('loading...')
    
    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    })
    const data = await res.json()
  
    if (!data.data) {
      return setStatus('失败')
    }

    const url = createBlobUrl(data.data)

    audioRef.current.src = url
    audioRef.current.play()

  }

  return (
    <div className='container'>
      <div>
        <label>Prompt</label>
        <button onClick={generateAudio}>生成&播放</button>
        <textarea onChange={(e) => setInputText(e.target.value)}></textarea>
      </div>
      <div className="output">
        <div>{status}</div>
        <audio ref={audioRef}></audio>
      </div>
    </div>
  )
}



// blob:https://v.qq.com/5c4a8974-82e5-484a-a176-4c19ecde54e1