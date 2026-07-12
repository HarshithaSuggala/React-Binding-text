import { useState } from 'react'
import './App.css'

function App() {
  const [fullname, setfullname] = useState('')
  const [department, setdepartment] = useState('')

  const onUserSubmit = (e) => {
    e.preventDefault()
    console.log("Full Name:", fullname)
    console.log("Department:", department)
  }

  return (
    <>
      <form onSubmit={onUserSubmit}>
        
        <div className="input-field">
          <label>Full Name</label>
          <input 
            type="text" 
            value={fullname}
            onChange={(e) => setfullname(e.target.value)} 
          />
        </div>

        <div className="input-field">
          <label>Department</label>
          <select 
            value={department}
            onChange={(e) => setdepartment(e.target.value)}
          >
            <option value="">SELECT</option>
            <option value="CSE">CSE</option>
            <option value="AIDS">AIDS</option>
            <option value="AIML">AIML</option>
            <option value="ECE">ECE</option>
          </select>
        </div>

        <button type="submit">SUBMIT</button>

      </form>
    </>
  )
}

export default App