'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <a href="/" className="brand" aria-label="ABSTRA home">ABSTRA<span>®</span></a>
      <div className="header-description">INDEPENDENT CREATIVE HOUSE<br />IDEAS MADE TANGIBLE.</div>
      <nav className={open ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
        <a onClick={() => setOpen(false)} href="/#about">About</a>
        <a onClick={() => setOpen(false)} href="/#capabilities">Capabilities</a>
        <a onClick={() => setOpen(false)} href="/#contact" className="nav-contact">Let&apos;s talk <ArrowUpRight size={14} /></a>
      </nav>
      <div className="header-controls">
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </header>
  )
}
