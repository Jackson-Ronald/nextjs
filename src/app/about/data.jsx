import React from 'react'
import style from './data.module.css'
import Image from 'next/image'
const data = () => {
  return (
    <div className={ style.info}>
        <div className={style.datacontainer}>
            <div className={style.data}>
              
              <Image src='/clock.png'width={30} height={30} alt='image'></Image>
                <h5 className={style.datatitle}>experience</h5>
                <p className={style.datasubt}>8 years +</p>
            </div>
             <div className={style.data}>
               <Image src='/box.png'width={30} height={30} alt='image'></Image>
                <h5 className={style.datatitle}>projects</h5>
                <p className={style.datasubt}>58 +</p>
            </div>
             <div className={style.data}>
               <Image src='/suport.png'width={30} height={30} alt='image'></Image>
                <h5 className={style.datatitle}>support</h5>
                <p className={style.datasubt}>24/7</p>
            </div>
             <div className={style.desc}>
        <p>experienced self taught software engineer with better ubderstanding of digital
            designs trends and marketing ,product deveelopment ,graphics designing video editting 
            with certifications in all these fields
        </p>
        <button className={style.btn}>DOWNLOAD CV 
            <Image src='/document.png'width={30} height={30} alt='image'></Image>
        </button>
      </div>
        </div>
     
    </div>
  )
}

export default data
