import { motion, useScroll, useTransform } from 'framer-motion'
import { useReduceMotion } from '../../hooks/useMotionPreference'
import { useEffect, useRef, useState } from 'react'

import type { ContactMethod } from '../../types/portfolio'
import { Icon } from '../ui/Icon'
import { MotionReveal } from '../ui/MotionReveal'
import { useAmbientActivity } from '../../hooks/useAmbientActivity'

interface ContactSectionProps {
  contactMethods: ContactMethod[]
}

// Copies the address so a visitor on a machine without a mail client still leaves with it.
function CopyAddress({ address }: { address: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${address}`
    }
  }

  return (
    <button type="button" className="contact-copy" data-copied={copied} onClick={copy}>
      <span aria-live="polite">{copied ? 'Copied to clipboard' : 'Copy address'}</span>
    </button>
  )
}

export function ContactSection({ contactMethods }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const reduceMotion = useReduceMotion()
  const ambientActive = useAmbientActivity(sectionRef)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const finaleScale = useTransform(scrollYProgress, [0, 0.24, 0.68, 1], [0.88, 1, 1.04, 0.96])
  const finaleY = useTransform(scrollYProgress, [0, 0.35, 1], [36, 0, -48])

  return (
    <section ref={sectionRef} id="contact" className="contact-section" data-reduced={reduceMotion} data-ambient-active={ambientActive}>
      <MotionReveal className="contact-section__intro">
        <div className="section-intro__eyebrow">
          <p className="section-kicker">Contact</p>
        </div>
        <div className="contact-section__intro-grid">
          <motion.h2 className="section-heading contact-heading" style={reduceMotion ? undefined : { scale: finaleScale, y: finaleY }}>
            Bring me the <em>hard part.</em>
          </motion.h2>
          <div>
            <p className="contact-section__invitation">
              If you&apos;re building something that needs careful backend or applied AI work, I&apos;d like to hear about it.
            </p>
            <div className="contact-section__availability-banner">
              <span className="contact-section__status-beacon" aria-hidden="true" />
              <span>Warsaw, Poland / Remote — Open to internship &amp; junior engineering roles</span>
            </div>
          </div>
        </div>
      </MotionReveal>

      <div className="contact-section__layout">
        <div className="contact-section__links">
          {contactMethods.map((method, index) => {
            return (
              <MotionReveal
                key={method.label}
                className="contact-section__link-wrap"
                delay={0.14 + index * 0.08}
              >
                <a
                  className={`contact-section__link${index === 0 ? ' contact-section__link--featured' : ''}`}
                  href={method.href}
                  rel={method.href.startsWith('http') ? 'noreferrer' : undefined}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  data-magnetic
                >
                  <span className="contact-section__link-index">0{index + 1}</span>
                  <span className="contact-section__link-meta">
                    <span className="contact-section__link-label">
                      {method.label}
                    </span>
                    <span className="contact-section__link-value">
                      {method.value}
                    </span>
                  </span>
                  <span className="contact-section__link-icon">
                    <Icon name={method.icon} className="contact-section__icon-svg" />
                  </span>
                </a>
                {method.href.startsWith('mailto:') ? <CopyAddress address={method.value} /> : null}
              </MotionReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
