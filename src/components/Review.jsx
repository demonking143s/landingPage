import React, {useState} from 'react'

const Review = () => {

    const [review, setReview] = useState('empReview');
  return (
    <div className='reviewSection' id='reviews'>
      <div className='reviewHeader'>
        <h3 className='empReviewHead' onClick={()=>setReview('empReview')}>Employee Review</h3>
        <h3 className='clientReviewHead' onClick={()=>setReview('clientReviw')}>Client Review</h3>
      </div>
      {
        review === 'empReview' ? 
        (
          <div className='empReview'>
        <div>
          <h4>Great Work Expierence</h4>
          <h5>Karthik</h5>
          <p>Good work expierence, No pressure, Celebrate festivels</p>
        </div>
        <div>
          <h4>Great Work Expierence</h4>
          <h5>Karthik</h5>
          <p>Good work expierence, No pressure, Celebrate festivels</p>
        </div>
        <div>
          <h4>Great Work Expierence</h4>
          <h5>Karthik</h5>
          <p>Good work expierence, No pressure, Celebrate festivels</p>
        </div>
      </div>
        ) : (
          <div className='clientReview'>
        <div>
          <h4>Great Work Expierence</h4>
          <h5>Karthik</h5>
          <p>Good work expierence, No pressure, Celebrate festivels</p>
        </div>
        <div>
          <h4>Great Work Expierence</h4>
          <h5>Karthik</h5>
          <p>Good work expierence, No pressure, Celebrate festivels</p>
        </div>
        <div>
          <h4>Great Work Expierence</h4>
          <h5>Karthik</h5>
          <p>Good work expierence, No pressure, Celebrate festivels</p>
        </div>
      </div>
        )
      }
      
      
    
    </div>
  )
}

export default Review