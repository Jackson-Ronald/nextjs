import React from 'react'
import style from'./service.module.css'
import Image from 'next/image'
const service = () => {
  return (
    <div className={style.service}>
        <div className={style.item}>
            
            <Image src='/internet.png' width={50} height={50} alt='serv'></Image>
        <h1 className={style.serv}>web design</h1>
        </div>
        <div className={style.item}>
            
            <Image src='/vector.png' width={50} height={50} alt='serv'></Image>
        <h1 className={style.serv}>
            Graphics designs</h1>
        </div>
        <div className={style.item}>
            
            <Image src='/mobilw.png' width={50} height={50} alt='serv'></Image>
        <h1 className={style.serv}>APP Development</h1>
        </div>
      
    </div>
  )
}

export default service
