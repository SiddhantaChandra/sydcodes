"use client"

import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

import logoLarge from '@/public/logo-large-opt.webp'
import logoShort from '@/public/logo-short.webp'
import Icon from '../Icon'

const Navbar = () => {
  const [active, setActive] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const socialLinks = {
    linkedin: 'https://www.linkedin.com/in/siddhantachandra/',
    github: 'https://github.com/SiddhantaChandra',
    resume: '/SiddhantaChandra_CV.pdf',
  }

  useEffect(() => {
    const ids = ['home', 'experience', 'projects', 'expertise', 'contact']
    let frame
    const updateActive = () => {
      frame = undefined
      let current = 'home'
      for (const id of ids) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= 140) current = id
      }
      setActive(current)
    }
    const scheduleUpdate = () => {
      if (frame === undefined) frame = requestAnimationFrame(updateActive)
    }
    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(document.body)
    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMenuOpen(false)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement
    const lenis = window.__lenis
    const wasStopped = lenis?.isStopped
    document.body.style.overflow = 'hidden'
    lenis?.stop()
    // Move focus after the overlay becomes visible.
    const focusFrame = requestAnimationFrame(() => {
      menuRef.current?.querySelector('button')?.focus()
    })
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setIsMenuOpen(false)
      }
      if (event.key !== 'Tab') return
      const focusable = menuRef.current?.querySelectorAll('a[href], button')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!menuRef.current.contains(document.activeElement)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (!wasStopped) lenis?.start()
      previousFocus?.focus({ preventScroll: true })
    }
  }, [isMenuOpen])

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <header className="site-navbar fixed inset-x-0 top-0 flex justify-center z-30 mt-2 px-3">
      {/* Desktop Navbar */}
      <nav aria-label="Main navigation" className="w-full max-w-6xl items-center justify-between px-6 py-2 bg-[#111111]/75 rounded-full backdrop-blur-sm border border-primary/20 shadow-none hidden lg:flex 2xl:max-w-7xl">
        <Image src={logoLarge} alt="Siddhanta Chandra logo" className="h-8 w-auto" />
        <div className="flex gap-1">
          {links.map((l) => {
            const isActive = active === l.id
            const base = 'text-center text-sm font-semibold px-4 py-2 rounded-full'
            const state = isActive ? 'bg-primary text-black' : 'text-primary hover:bg-primary/20'
            return (
              <Link
                key={l.id}
                href={`#${l.id}`}
                className={`${base} ${state}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {l.label}
              </Link>
            )
          })}
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-full hover:text-accent transition-colors duration-200"
          >
            <Icon name="github" size={22} />
          </Link>
          <Link
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded-full hover:text-accent transition-colors duration-200"
          >
            <Icon name="linkedin" size={22} />
          </Link>
        </div>
      </nav>

      {/* Mobile Navbar */}
      <div className="w-full lg:hidden">
        <div className="w-full items-center justify-between px-5 py-3 rounded-full border border-primary/20 flex bg-[#111111]/75 backdrop-blur-sm shadow-none">
          <Image src={logoShort} alt="Siddhanta Chandra logo" className="h-8 w-auto" />
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-dialog"
            className="grid h-10 w-10 place-items-center rounded-xl  transition-colors duration-200"
          >
            <Icon key={isMenuOpen ? 'close' : 'menu'} name={isMenuOpen ? 'close' : 'menu'} size={32} />
          </button>
        </div>

        <div
          ref={menuRef}
          id="mobile-navigation-dialog"
          role="dialog"
          aria-label="Navigation menu"
          aria-modal={isMenuOpen ? true : undefined}
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen}
          data-lenis-prevent
          className={`fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-accent transition-opacity duration-300 ease-out ${isMenuOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible pointer-events-none'
            }`}
        >
          <div className="flex min-h-full flex-col px-8 py-5">
            <div className="flex items-center justify-between">
              <Image src={logoShort} alt="Siddhanta Chandra logo" className="h-8 w-auto" />
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close navigation menu"
                className="grid h-10 w-10 place-items-center rounded-xl  transition-colors duration-200"
              >
                <Icon name="close" size={32} />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className={`my-8 flex flex-1 shrink-0 flex-col justify-center gap-4 transition-all duration-500 ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
            >
              {links.map((l, idx) => {
                const isActive = active === l.id
                const base = 'block rounded-2xl px-5 py-4 text-3xl font-semibold tracking-wide transition-all duration-300'
                const state = isActive
                  ? 'bg-black text-primary translate-x-2'
                  : 'bg-black/10 text-black hover:bg-black/20'
                return (
                  <Link
                    key={l.id}
                    href={`#${l.id}`}
                    className={`${base} ${state}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    style={{ transitionDelay: `${idx * 50}ms` }}
                  >
                    {l.label}
                  </Link>
                )
              })}
            </nav>

            <div className="flex shrink-0 items-center justify-between gap-3 rounded-2xl bg-black/10 p-3">
              <Link
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-12 w-12 place-items-center rounded-xl bg-black/10 text-black hover:bg-black/20 transition-colors duration-200"
              >
                <Icon name="linkedin" size={24} />
              </Link>
              <Link
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-12 w-12 place-items-center rounded-xl bg-black/10 text-black hover:bg-black/20 transition-colors duration-200"
              >
                <Icon name="github" size={24} />
              </Link>
              <a
                href={socialLinks.resume}
                download
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-black border border-black/20 hover:bg-primary/90 transition-colors duration-200"
              >
                <Icon name="download" size={20} />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
