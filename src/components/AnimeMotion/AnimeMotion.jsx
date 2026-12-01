
import { useEffect, useRef } from 'react'
import {
  animate,
  createTimeline,
  stagger,
  splitText,
  svg,
  onScroll,
} from 'animejs'

export default function AnimeMotion() {
  const pathRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    const root = document.querySelector('.experience-home')

    if (!root) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const animations = []
    const cleanups = []

    // HERO: character-by-character entrance
    const heading = root.querySelector('.hero-copy h1')
    let split

    if (heading) {
      split = splitText(heading, {
        chars: {
          class: 'anime-hero-char',
          wrap: 'clip',
        },
        accessible: true,
      })

      const timeline = createTimeline({
        defaults: { ease: 'outExpo' },
      })

      timeline
        .add(split.chars, {
          opacity: [0, 1],
          y: ['110%', '0%'],
          rotateX: [-75, 0],
          duration: 1000,
          delay: stagger(22),
        }, 0)
        .add(root.querySelector('.kicker'), {
          opacity: [0, 1],
          y: [15, 0],
          duration: 650,
        }, 150)
        .add(root.querySelector('.acid-label'), {
          opacity: [0, 1],
          x: [-20, 0],
          duration: 700,
        }, 250)
        .add(root.querySelector('.hero-lead'), {
          opacity: [0, 1],
          y: [20, 0],
          duration: 750,
        }, 450)
        .add(root.querySelector('.line-link'), {
          opacity: [0, 1],
          y: [15, 0],
          duration: 650,
        }, 600)

      animations.push(timeline)
    }

    // SCROLL: reveal sections as they enter the viewport
    const targets = root.querySelectorAll(
      '.section-meta, .about-copy, .principle, .learning, .work-heading, .project-orbit, .contact-content'
    )

    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return

        current.unobserve(entry.target)

        const animation = animate(entry.target, {
          opacity: [0, 1],
          y: [25, 0],
          filter: ['blur(7px)', 'blur(0px)'],
          duration: 850,
          ease: 'outExpo',
        })

        animations.push(animation)
      })
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -7% 0px',
    })

    targets.forEach(element => {
      element.style.opacity = '0'
      observer.observe(element)
    })

    // STAGGER: project selector markers
    const orbit = root.querySelector('.project-orbit')

    if (orbit) {
      const nodes = orbit.querySelectorAll('.project-node')

      const orbitObserver = new IntersectionObserver((entries, current) => {
        if (!entries.some(entry => entry.isIntersecting)) return

        current.disconnect()

        animations.push(
          animate(nodes, {
            opacity: [0, 1],
            scale: [0.5, 1],
            delay: stagger(75, { from: 'center' }),
            duration: 750,
            ease: 'outBack',
          })
        )
      }, { threshold: 0.2 })

      orbitObserver.observe(orbit)
      cleanups.push(() => orbitObserver.disconnect())
    }

    // SVG: draw interface icon strokes
    const iconPaths = root.querySelectorAll(
      '.exp-brand svg path, .line-link svg path, .contact-cta svg path, .exp-footer svg path'
    )

    if (iconPaths.length) {
      animations.push(
        animate(svg.createDrawable(iconPaths), {
          draw: ['0 0', '0 1'],
          delay: stagger(65),
          duration: 900,
          ease: 'inOut(3)',
        })
      )
    }

    // SCROLL-LINKED: rotate the contact emblem
    const emblem = root.querySelector('.contact-emblem')

    if (emblem) {
      animations.push(
        animate(emblem, {
          rotate: 180,
          duration: 1200,
          ease: 'linear',
          autoplay: onScroll({
            target: emblem,
            sync: true,
          }),
        })
      )
    }

    // INTERACTION: subtle response to buttons and project markers
    const interactive = root.querySelectorAll(
      '.project-node, .line-link, .contact-cta, .availability'
    )

    interactive.forEach(element => {
      const enter = () => {
        animations.push(
          animate(element, {
            scale: 1.045,
            duration: 260,
            ease: 'outBack',
          })
        )
      }

      const leave = () => {
        animations.push(
          animate(element, {
            scale: 1,
            duration: 320,
            ease: 'out(3)',
          })
        )
      }

      element.addEventListener('pointerenter', enter)
      element.addEventListener('pointerleave', leave)

      cleanups.push(() => {
        element.removeEventListener('pointerenter', enter)
        element.removeEventListener('pointerleave', leave)
      })
    })

    // MOTION PATH + SVG DRAWING
    if (pathRef.current && dotRef.current) {
      animations.push(
        animate(svg.createDrawable(pathRef.current), {
          draw: ['0 0', '0 1'],
          duration: 1800,
          ease: 'inOut(3)',
        })
      )

      animations.push(
        animate(dotRef.current, {
          ...svg.createMotionPath(pathRef.current),
          duration: 14000,
          ease: 'linear',
          loop: true,
        })
      )
    }

    cleanups.push(() => observer.disconnect())
    cleanups.push(() => split?.revert())

    return () => {
      cleanups.forEach(cleanup => cleanup())
      animations.forEach(animation => animation?.pause?.())
    }
  }, [])

  return (
    <svg
      className="anime-path-decoration"
      viewBox="0 0 120 120"
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d="M60 5 A55 55 0 1 1 59.9 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="2 4"
      />

      <circle
        ref={dotRef}
        cx="60"
        cy="5"
        r="2.5"
        fill="currentColor"
      />
    </svg>
  )
}
