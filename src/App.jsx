import { useState } from 'react'


function App() {
  const [text, setText] = useState('')
  const [models, setModels] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    console.log(text, models)
  }

  return (
    <>

      <div>{text}, {models} </div>
      <form onSubmit={handleSubmit} >
        <textarea value={text} onChange={(e) => setText(e.target.value)}> </textarea>
        <select value={models} onChange={(e) => setModels(e.target.value)}>
          <option value="codeWhitMe_1.2">codeWhitMe_1.2</option>
          <option value="cptCore_2">cptCore_2</option>
        </select>
        <button type="submit">Invia</button>
      </form>
    </>
  )
}

export default App
