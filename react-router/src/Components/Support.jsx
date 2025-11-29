import React from 'react'
import { useNavigate } from 'react-router-dom'

const Support = () => {
  const navigate = useNavigate()
  
  function clickHandler(){
    navigate("/about")
  }
  function goBackHandler(){
    navigate(-1)
  }
  return (
    <div>
      <div>Support</div>
      <button onClick={clickHandler}>Go to about page</button>
      <button onClick={goBackHandler}>Go Back</button>
    </div>
  )
}

export default Support