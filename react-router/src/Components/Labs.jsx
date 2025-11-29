import React from 'react'
import { useNavigate } from 'react-router-dom'

const Labs = () => {
  const navigate = useNavigate();

  function clickHandler() {
    navigate("/about")
  }

  function goBackHandler() {
    navigate(-1)
  }
  return (
    <div>
      <div>Labs</div>
      <button onClick={clickHandler}>Move to About PAge</button>
      <button onClick={goBackHandler}>Go Back</button>
    </div>
  )
}

export default Labs