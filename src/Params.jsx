import React from 'react'
import { useParams } from 'react-router-dom'

const Params = () => {
  const {name}=useParams()
  console.log(name)
  return (
    <div>Params</div>
  )
}

export default Params