import React from 'react'
import style from './NavBar.module.css'
import Link from 'next/link'
const NavBar = ({children}) => {
  return (
    <div>
      <nav className={style.head}>
        <Link className={style.logo }href='/'>RONALDDEV</Link>
        <ul className={style.links}>
        <Link className={style.link} href='/'>about</Link>
        <Link className={style.link} href='/'>skills</Link>
        <Link className={style.link} href='/'>projects</Link>
        <Link className={style.link} href='/'>contac</Link>
        </ul>
      </nav>
       {children}
    </div>
   
  )
}

export default NavBar
