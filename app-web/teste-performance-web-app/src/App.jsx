import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [times, setTimes] = useState(0)

  const processFetch = async res => {
    const time = res.headers.get("X-Response-Time");
    const resp = await res.json()
    resp.processingMs = time
    return resp
  }

  const fetchProcess = async (path = "") => {
    const { processId, processingMs, data } = await fetch(`http://localhost:3000/process/${path}`, { method: 'POST', data: { times } }).then(processFetch)
    console.log(processId, processingMs, data)
  }

  return (
    <>
      <input placeholder='rodar x processos' onChange={(e) => setCount(e.target.value)} />
      <input placeholder='rodar x vezes cada processo' onChange={(e) => setTimes(e.target.value)} />
      <button style={{ margin: "10px" }} onClick={() => {
        Array(parseInt(count)).keys().forEach((_, item) => {
          fetchProcess()
        })
      }}>Rodar</button>

      <button style={{ margin: "10px" }} onClick={() => {
        Array(parseInt(count)).keys().forEach((_, item) => {
          fetchProcess("worker")
        })
      }}>Rodar worker</button>

      <button style={{ margin: "10px" }} onClick={() => {
        Array(parseInt(count)).keys().forEach((_, item) => {
          fetchProcess("produce")
        })
      }}>Rodar filas</button>
    </>
  )
}

export default App
