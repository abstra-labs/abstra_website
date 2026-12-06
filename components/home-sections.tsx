import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Asterisk } from 'lucide-react'
import { capabilities, projects } from '@/lib/content'

export function Hero() {
  return <section className="hero" id="top">
    <div className="hero-topline hero-reveal"><span>CREATIVE HOUSE / EST. FOR WHAT&apos;S NEXT</span><span>INDEPENDENT BY DESIGN &nbsp; ✳</span></div>
    <div className="hero-main">
      <div className="hero-image"><Image src="/images/abstra-hero.png" alt="Abstract chrome sculpture on a black background" fill priority sizes="(max-width: 700px) 100vw, 60vw" /></div>
      <div className="hero-side hero-reveal"><span className="tiny-label">[ A DIFFERENT PERSPECTIVE ]</span><p>From the first spark<br />to the final experience.</p><span className="hero-side-line" /></div>
      <div className="hero-title-wrap"><div className="hero-kicker hero-reveal"><span>AN IDEA IS ONLY</span><span>THE BEGINNING <ArrowDownRight size={15} /></span></div><h1 className="hero-title hero-reveal">ABSTRA<span className="hero-star">✳</span></h1><div className="hero-title-bottom hero-reveal"><span>CREATIVE HOUSE</span><span>STRATEGY &nbsp; / &nbsp; IMAGE &nbsp; / &nbsp; DIGITAL</span></div></div>
    </div>
    <div className="hero-bottom hero-reveal"><div className="scroll-cue"><span className="round-icon"><ArrowDown size={15} /></span><span>SCROLL TO EXPLORE</span></div><p>WE TURN IDEAS INTO IDENTITIES<br />AND IDENTITIES INTO EXPERIENCES.</p><span className="hero-index">[ 01 — 05 ]</span></div>
  </section>
}

export function Intro() {
  return <section className="intro section-wrap" id="about"><div className="section-label" data-reveal><span>01 / THE HOUSE</span><span>THINK BEYOND THE EXPECTED</span></div><div className="intro-grid"><div className="intro-marker" data-reveal><Asterisk size={44} strokeWidth={1} /><span>GOOD IDEAS<br />DESERVE TO<br />BE SEEN.</span></div><div data-reveal><h2>We make the<br /><span className="outline">intangible</span> tangible<span className="accent">.</span></h2><div className="intro-copy"><p>ABSTRA is an independent creative house connecting ideas, imagery and technology to build brands that mean something.</p><p>From concept to camera lens to code, we bring every part of the picture together. Because the best ideas deserve more than one dimension.</p></div><a className="text-link" href="#capabilities">GET TO KNOW US <ArrowUpRight size={16} /></a></div></div></section>
}

export function Work() {
  return <section className="work section-wrap" id="work"><div className="section-label" data-reveal><span>02 / SELECTED EXPLORATIONS</span><span>THE POSSIBILITIES ARE THE POINT</span></div><div className="work-heading" data-reveal><h2>Made to<br /><span className="outline">move you.</span></h2><p>A glimpse into how we think, make and bring ideas to life.<br /><span>Self-initiated concepts, not client projects.</span></p></div><div className="project-grid">{projects.map((project) => <Link href={`/work/${project.slug}`} className="project-card" key={project.slug} data-reveal><div className="project-image"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 700px) 100vw, 50vw" /><span className="project-arrow"><ArrowUpRight size={22} /></span><span className="project-concept">SELF-INITIATED CONCEPT</span></div><div className="project-meta"><div><span className="project-number">{project.number} / {project.year}</span><h3>{project.name}</h3></div><span className="project-category">{project.category}</span></div></Link>)}</div><div className="work-bottom"><span>ALWAYS EXPLORING. NEVER STANDING STILL.</span><span>MORE TO COME ↗</span></div></section>
}

export function Capabilities() {
  return (
    <section className="capabilities section-wrap" id="capabilities">
      <div className="section-label" data-reveal>
        <span>03 / WHAT WE DO</span>
        <span>ONE HOUSE. MANY PERSPECTIVES.</span>
      </div>
      <div className="cap-grid">
        <div data-reveal>
          <h2>Different<br />disciplines.<br /><span className="outline">One vision.</span></h2>
          <p className="cap-intro">A connected approach to creating things that look, feel and work better.</p>
        </div>
        <div className="cap-radial" data-reveal aria-label="Capabilities radial graph">
          <svg className="cap-radial-svg" viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="165" className="cap-ring" />
            <circle cx="200" cy="200" r="105" className="cap-ring cap-ring-inner" />
            <line x1="200" y1="35" x2="200" y2="365" className="cap-spoke" />
            <line x1="35" y1="200" x2="365" y2="200" className="cap-spoke" />
            <circle cx="200" cy="35" r="4" className="cap-dot" />
            <circle cx="365" cy="200" r="4" className="cap-dot" />
            <circle cx="200" cy="365" r="4" className="cap-dot" />
            <circle cx="35" cy="200" r="4" className="cap-dot" />
          </svg>
          <div className="cap-center">
            <Asterisk size={22} strokeWidth={1.25} />
            <span>ONE<br />VISION</span>
          </div>
          {capabilities.map((cap, i) => (
            <div className={`cap-node cap-node-${i}`} key={cap.title}>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Process() {
  const steps = [
    ['01', 'THE SPARK', 'A conversation, a hunch, an obsession—we start by finding what makes an idea worth chasing.'],
    ['02', 'THE THINKING', 'We strip away the noise to uncover the angle, feeling, and direction that only we would take.'],
    ['03', 'THE MAKING', 'We experiment across image, form, and code until the concept feels unmistakably alive.'],
    ['04', 'THE RELEASE', 'We refine the details and put something original into the world—built to resonate, not just exist.'],
  ]
  return <section className="process section-wrap"><div className="section-label" data-reveal><span>04 / THE PROCESS</span><span>NOT JUST ANOTHER CREATIVE HOUSE</span></div><div className="process-heading" data-reveal><h2>Not just another<br /><span className="outline">creative house.</span></h2><p>We don&apos;t follow a rigid agency playbook. Every idea finds its own shape—here&apos;s how ours usually unfolds.</p></div><div className="process-grid">{steps.map(([number, title, copy]) => <div className="process-step" key={number} data-reveal><span className="process-number">/{number}</span><h3>{title}</h3><p>{copy}</p></div>)}</div></section>
}

export function Contact() {
  return <><section className="contact section-wrap" id="contact"><div className="section-label"><span>05 / START SOMETHING</span><span>THE NEXT CHAPTER IS YOURS</span></div><div className="contact-main" data-reveal><div><span className="contact-pre">HAVE AN IDEA?</span><h2>Let&apos;s make<br /><span>something</span><br />matter<span className="accent">.</span></h2></div><a className="contact-button" href="mailto:studiosabstra@gmail.com?subject=Let%27s%20make%20something%20matter" aria-label="Email ABSTRA about a project"><ArrowUpRight size={38} /><span>START A<br />PROJECT</span></a></div><div className="contact-bottom"><p>BIG IDEA, SMALL IDEA, HALF-FORMED IDEA.<br />WE&apos;D LOVE TO HEAR IT.</p><a href="mailto:studiosabstra@gmail.com">STUDIOSABSTRA@GMAIL.COM ↗</a></div></section><footer className="footer"><a href="#top" className="footer-logo">ABSTRA<span>®</span></a><div><span>INDEPENDENT CREATIVE HOUSE</span><span>MADE FOR WHAT&apos;S NEXT.</span></div><div><span>© {new Date().getFullYear()} ABSTRA</span><a href="#top">BACK TO TOP ↑</a></div></footer></>
}
