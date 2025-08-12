import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Dta from "./about/data";
import Skills from "./skills/skills";
import Service from "./services/service";
import Contact from "./contact/contact";
import Test from "./testimonial/text";

export default function Home() {
  return (
    <div className={styles.page}>
   <div className={styles.hero}>
      <div className={styles.herotxt}>
      <h5>RONALD dev</h5>
      <h1>am DEVELOPER/ SCIENTIST</h1>
      <p>enhancing your clients digital experience and adventure enjoying 
        <br /> your services 
        with professional websites applications and systems
      </p>
      <br />
      <Link className={styles.btnv} href={'/'}>SAY HELLO</Link>
     </div>
     <Image src={'/black.png'} width={500} height={500}className={styles.img}  alt="hero"/>
   </div>
   
  <section className={styles.about_container}>
<h4 className={styles.abtitle}>about me</h4>
<p className={styles.subtitle}> my introduction</p>
<div className={styles.about_infor}>
 <div className={styles.img_div}>
  <Image src={'/black.png'} width={300} height={500}className={styles.img_about}  alt="hero"/></div>

<Dta/>
</div>

  </section>
<section className={styles.skillssection}>
  <h1 className={styles.skilltitle}>MY SKILLS</h1>
<Skills/>
</section>
<section className={styles.skillssection}>
  <h1 className={styles.skilltitle}>SERVICES</h1>
<p className={styles.desc}>what i offer</p>
<Service/>
</section>
<section>
   <h1 className={styles.skilltitle}>TESTIMONAILS</h1>
<p className={styles.desc}>what clients say</p>
  <Test/>
</section>
<section>
   <h1 className={styles.skilltitle}>CONTACT ME</h1>
<p className={styles.desc}>lets get in touch now</p>
  <Contact/>
</section>

    </div>
    
  );
}
