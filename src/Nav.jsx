import React from 'react'
import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">about</NavLink>
      <NavLink to="/contact">contact</NavLink>
      <NavLink to="/about:name">params</NavLink>
    </>
  )
}

export default Nav