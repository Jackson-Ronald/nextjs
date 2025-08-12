import React from 'react'
import style from "./text.module.css"
import Image from 'next/image'
const text = () => {
  return (
    <div className={style.scroll}>
        <div className={style.test}>

            <Image src='/quotes.png'width={15} height={15} alt='qu'/>
            <h4>may longo</h4>
            <Image src='/black.png'width={50} height={50} alt='qu'/>
            <p>
                "Ronalds work on our mobile app blew us away. He didnt just build features—he crafted experiences. Every screen, transition, and animation felt purposeful and polished. His attention to detail and user-first mindset made our app stand out in a crowded market. We couldnt be happier with the results." — Chloe M., CEO at Wanderly
             <Image src='/quote.png'width={15} height={15} alt='qu'/>
            </p>
        </div>
         <div className={style.test}>
            <Image src='/quotes.png'width={15} height={15} alt='qu'/>
            <h4>lee maxwell</h4>
            <Image src='/black.png'width={50} height={50} alt='qu' className={style.client}/>
            <p>
                Working with Ronald was a masterclass in software engineering. He built a custom CRM for our team that not only met every requirement but also included thoughtful design touches that made it a joy to use. His code is clean, scalable, and well-documented. We’ve already recommended him to three other companies." — Liam R., Operations Director at Vertex Group
             <Image src='/quote.png'width={15} height={15} alt='qu'/>
            </p>
        </div>
         <div className={style.test}>
            <Image src='/quotes.png'width={15} height={15} alt='qu' className={style.client}/>
            <h4>ssebunya james</h4>
            <Image src='/black.png'width={50} height={50} alt='qu'/>
            <p>
                Ronald completely transformed our outdated web app into a sleek, modern platform that our users love. His design intuition is unmatched—he knows how to balance aesthetics with functionality. The new UI is intuitive, fast, and visually stunning. We’ve seen a 60% increase in user engagement since launch. Ronald is a rare blend of engineer and artist." — Maya T., Head of Product at BrightPath
             <Image src='/quote.png'width={15} height={15} alt='qu' className={style.client}/>
            </p>
        </div>
      



      <div className={style.test}>

            <Image src='/quotes.png'width={15} height={15} alt='qu'/>
            <h4>may longo</h4>
            <Image src='/black.png'width={50} height={50} alt='qu'/>
            <p>
                "Ronalds work on our mobile app blew us away. He didnt just build features—he crafted experiences. Every screen, transition, and animation felt purposeful and polished. His attention to detail and user-first mindset made our app stand out in a crowded market. We couldnt be happier with the results." — Chloe M., CEO at Wanderly
             <Image src='/quote.png'width={15} height={15} alt='qu'/>
            </p>
        </div>
         <div className={style.test}>
            <Image src='/quotes.png'width={15} height={15} alt='qu'/>
            <h4>lee maxwell</h4>
            <Image src='/black.png'width={50} height={50} alt='qu' className={style.client}/>
            <p>
                Working with Ronald was a masterclass in software engineering. He built a custom CRM for our team that not only met every requirement but also included thoughtful design touches that made it a joy to use. His code is clean, scalable, and well-documented. We’ve already recommended him to three other companies." — Liam R., Operations Director at Vertex Group
             <Image src='/quote.png'width={15} height={15} alt='qu'/>
            </p>
        </div>
         <div className={style.test}>
            <Image src='/quotes.png'width={15} height={15} alt='qu' className={style.client}/>
            <h4>ssebunya james</h4>
            <Image src='/black.png'width={50} height={50} alt='qu'/>
            <p>
                Ronald completely transformed our outdated web app into a sleek, modern platform that our users love. His design intuition is unmatched—he knows how to balance aesthetics with functionality. The new UI is intuitive, fast, and visually stunning. We’ve seen a 60% increase in user engagement since launch. Ronald is a rare blend of engineer and artist." — Maya T., Head of Product at BrightPath
             <Image src='/quote.png'width={15} height={15} alt='qu' className={style.client}/>
            </p>
        </div>
      
    </div>
  )
}

export default text
