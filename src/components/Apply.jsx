import React, {useState, useEffect} from 'react'

const Apply = () => {
    const [name, setName] = useState('');
  const [qualification,SetQualification] = useState('');
  const [role, setRole] = useState('');

  useEffect(()=> {
    const storedData = localStorage.getItem('data');
  },[])

  

  const formSubmit = (e) => {
    e.preventDefault();
    const formData = {
      name: name,
      qualification: qualification,
      role: role
    }

    localStorage.setItem('formData', JSON.stringify(formData));

    console.log(formData);
    // Clear the form fields after submission
    setName('');
    SetQualification('');
    setRole('');
  }
  return (
    <div className='applySection' id='apply'>
      <form id="form">
        <label htmlFor='name'></label>
        <input id='name' type='text' placeholder='enter your name' value={name} onChange={(e)=>setName(e.target.value)}/>
        <label htmlFor='qualification'></label>
        <input id='qualification' type='text' placeholder='enter your qualification' value={qualification} onChange={(e)=>SetQualification(e.target.value)}/>
        <label htmlFor='role'></label>
        <input id='role' type='text' placeholder='enter your role' value={role} onChange={(e)=>setRole(e.target.value)}/>
        <button onClick={formSubmit}>Submit</button>
      </form>
    </div>
  )
}

export default Apply