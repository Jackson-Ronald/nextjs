import React from 'react'
import style from "./contact.module.css"
import Image from 'next/image'
const contact = () => {
  return (
    <div className={style.contact}>
        <div className={style.items}>
            <div className={style.card}>
                <Image src='/whatsapp.png' className={style.icon} width={40} height={40} alt='we'/>
                <h4>whatsapp</h4>
                <p>+256757661296</p>
            </div>
              <div className={style.card}>
                <Image src='/gmail.png' className={style.icon} width={40} height={40} alt='we'/>
                <h4>email</h4>
                <p>jacksonronald2002@gmail.com</p>
            </div>
             <div className={style.card}>
                <Image src='/call.png' className={style.icon} width={40} height={40} alt='we'/>
                <h4>call</h4>
                <p>0757661296/ 0766014755</p>
            </div>

        </div>
         <div className={style.items}>

            <form className={style.form1} >
                <div><input  type='text'placeholder='user name' className={style.input}/></div>
                  <div><input  type='email'placeholder='enter your email' className={style.input}/></div>
                    <div><input type='text' placeholder='user name' className={style.input}/></div>
                   <div> <button type='submit' className={style.send}> send</button></div>
            </form>
         </div>
      
    </div>
  )
}

export default contact
