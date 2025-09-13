import React, {useState} from 'react'

const Department = () => {
    const [box, setBox] = useState('none');
  return (
    <section className='departmentSection' id='department'>
      <div className='box' onClick={()=>setBox('box1')}>
      { 
        box === 'box1' ? 
        <div>
          <h4>Projects: 12</h4>
          <h4>Employee: 3</h4>
          <h4>Intern: 4</h4>
        </div>
        :
        <h3>Mern Stack Developer</h3>
      }
      </div>
      <div className='box' onClick={()=>setBox('box2')}>
      { 
        box === 'box2' ? 
        <div>
          <h4>Projects: 12</h4>
          <h4>Employee: 3</h4>
          <h4>Intern: 4</h4>
        </div>
        :
        <h3>Mobile App Developer</h3>
      }
      </div>
      <div className='box' onClick={()=>setBox('box3')}>
      { 
        box === 'box3' ? 
        <div>
          <h4>Projects: 12</h4>
          <h4>Employee: 3</h4>
          <h4>Intern: 4</h4>
        </div>
        :
        <h3>Graphical Designer</h3>
      }
      </div> 
    </section>
  )
}

export default Department