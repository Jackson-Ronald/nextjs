import React from 'react'
import style from './skills.module.css'
import Image from 'next/image'
const skills = () => {
  return (
    <div className={style.skills}>
       <div className={style.ds}>
        <h1>front end</h1>
        
      <div className={style.skill_container}>
<div className={style.scol}>
    <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> CSS</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> HTNL</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> JAVASCRIPT</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> SAAS</h4>
        <p className={style.level}>intermidate</p>
    </div>
</div>
<div className={style.scol}>
    <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> NEXT</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> FLUTTER</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> GSAP</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> JAVA</h4>
        <p className={style.level}>intermidate</p>
    </div>
</div>

      </div>
      </div> 

 <div className={style.ds}>
        <h1>backend</h1>

<div className={style.skill_container}>
<div className={style.scol}>
    <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> PHP</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> NODE JS</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> GIT</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> DJANGO</h4>
        <p className={style.level}>intermidate</p>
    </div>
</div>
<div className={style.scol}>
    <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> C++</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> ANRIOD</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> RUST</h4>
        <p className={style.level}>intermidate</p>
    </div>
     <div className={style.skillbox}>
        <h4><Image src='/check.png'width={20}height={20} alt='tick'/> SPRING </h4>
        <p className={style.level}>intermidate</p>
    </div>
</div>

      </div>
</div>
    </div>
  )
}

export default skills
