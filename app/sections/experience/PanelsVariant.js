'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { educationItems, experienceItems } from './data';
import styles from './PanelsVariant.module.css';

// One copy per panel, all fixed to the same spot. Each panel clips its own copy,
// so the title stays put and takes the colours of whatever slides beneath it.
function JourneyTitle() {
  return (
    <div className={styles.journey} aria-hidden="true">
      <div className="section-content mx-auto w-full max-w-4xl px-5 lg:max-w-6xl lg:px-6 2xl:max-w-7xl">
        <p className={`section-title ${styles.title}`}>Journey</p>
      </div>
    </div>
  );
}

export default function PanelsVariant() {
  const sectionRef = useRef(null);

  // The CSS needs each panel's height to pick its sticking point.
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      entries.forEach(({ target }) => target.style.setProperty('--panel-height', `${target.offsetHeight}px`));
    });
    sectionRef.current.querySelectorAll(`.${styles.panel}`).forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className={styles.section}>
      <h2 className="sr-only">Journey</h2>
      {experienceItems.map((item, itemIdx) => (
        <article key={item.company} className={`${styles.panel} ${itemIdx === 0 ? styles.a : styles.b}`}>
          <JourneyTitle />
          <div className="section-content mx-auto w-full max-w-4xl px-5 lg:max-w-6xl lg:px-6 2xl:max-w-7xl">
            <div className={styles.meta}>
              <Image src={item.companyImg} alt="" width={48} height={48} className={styles.logo} />
              <div>
                <h3 className={styles.role}>{item.role}</h3>
                <p>{item.company}<span className={styles.dot}> • </span><span className={`whitespace-nowrap ${styles.period}`}>{item.period}</span></p>
              </div>
            </div>
            <p className={styles.say}>{item.intro}</p>
            <ul className={styles.list}>
              {item.details.map((detail, idx) => (
                <li key={detail} className={item.hideLastDetailOnMobile && idx === item.details.length - 1 ? styles.skip : undefined}>{detail}</li>
              ))}
            </ul>
            <ul className={styles.tech} aria-label="Technologies">
              {item.techstack.map((tech) => <li key={tech.name}>{tech.name}</li>)}
            </ul>
          </div>
        </article>
      ))}
      <div className={`${styles.panel} ${styles.c}`}>
        <JourneyTitle />
        <div className="section-content mx-auto w-full max-w-4xl px-5 lg:max-w-6xl lg:px-6 2xl:max-w-7xl">
          <h3 className={styles.h3}>Education</h3>
          <ul className={styles.edu}>
            {educationItems.map((item) => (
              <li key={item.title}>
                <p>{item.period}</p>
                <h4 className={styles.eduTitle}>{item.title}</h4>
                <p>{item.institution}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Scroll room that keeps Education pinned while Projects slides over it. */}
      <div className={styles.hold} aria-hidden="true" />
    </section>
  );
}
