import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'

import { contactMethods, featuredProjects, navigationItems, projectAnchorId } from '../../data/portfolio'
import { useReduceMotion } from '../../hooks/useMotionPreference'

interface Command {
  id: string
  group: string
  label: string
  hint?: string
  run: () => void | Promise<void>
}

const email = contactMethods.find((method) => method.href.startsWith('mailto:'))?.value ?? ''

function jump(hash: string) {
  document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(null, '', hash)
}

function open(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

function buildCommands(onCopied: () => void): Command[] {
  return [
    ...navigationItems.map((item) => ({
      id: `go-${item.href}`,
      group: 'Go to',
      label: item.label,
      run: () => jump(item.href),
    })),
    ...featuredProjects.map((project) => ({
      id: `project-${project.name}`,
      group: 'Projects',
      label: project.name,
      hint: 'section',
      run: () => jump(`#${projectAnchorId(project.name)}`),
    })),
    ...featuredProjects.filter((project) => project.liveDemoUrl).map((project) => ({
      id: `live-${project.name}`,
      group: 'Open',
      label: `${project.name} live`,
      hint: 'new tab',
      run: () => open(project.liveDemoUrl!),
    })),
    ...featuredProjects.filter((project) => project.repositoryUrl).map((project) => ({
      id: `repo-${project.name}`,
      group: 'Open',
      label: `${project.name} source`,
      hint: 'GitHub',
      run: () => open(project.repositoryUrl!),
    })),
    {
      id: 'copy-email',
      group: 'Contact',
      label: 'Copy email address',
      hint: email,
      run: async () => {
        await navigator.clipboard.writeText(email)
        onCopied()
      },
    },
    ...contactMethods.filter((method) => method.href.startsWith('http')).map((method) => ({
      id: `contact-${method.label}`,
      group: 'Contact',
      label: method.label,
      hint: 'new tab',
      run: () => open(method.href),
    })),
  ]
}

const matches = (command: Command, query: string) => {
  const haystack = `${command.group} ${command.label}`.toLowerCase()
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((word) => haystack.includes(word))
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [toast, setToast] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const reduceMotion = useReduceMotion()

  const commands = useMemo(() => buildCommands(() => setToast('Email copied')), [])
  const results = useMemo(() => commands.filter((command) => matches(command, query)), [commands, query])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setIsOpen((value) => !value)
        setQuery('')
        setActive(0)
      }
    }
    const onOpen = () => setIsOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-command-palette', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-command-palette', onOpen)
    }
  }, [])

  useEffect(() => {
    if (isOpen) {
      returnFocus.current = document.activeElement as HTMLElement | null
      requestAnimationFrame(() => inputRef.current?.focus())
    } else {
      returnFocus.current?.focus?.({ preventScroll: true })
    }
  }, [isOpen])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 1800)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    document.getElementById(`cmd-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const close = () => {
    setIsOpen(false)
    setQuery('')
    setActive(0)
  }

  const runAt = async (index: number) => {
    const command = results[index]
    if (!command) return
    close()
    try {
      await command.run()
    } catch {
      setToast('Could not do that here')
    }
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((index) => (results.length ? (index + 1) % results.length : 0))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) => (results.length ? (index - 1 + results.length) % results.length : 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      void runAt(active)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      close()
    } else if (event.key === 'Tab') {
      event.preventDefault()
    }
  }

  const fade = reduceMotion ? { duration: 0 } : { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const }

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="cmdk"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.1 } }}
            transition={fade}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close()
            }}
          >
            <motion.div
              className="cmdk__panel"
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              initial={reduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={fade}
              onKeyDown={onKeyDown}
            >
              <input
                ref={inputRef}
                className="cmdk__input"
                placeholder="Jump to a project, open a demo, copy my email…"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActive(0)
                }}
                role="combobox"
                aria-expanded="true"
                aria-controls="cmdk-list"
                aria-activedescendant={results.length ? `cmd-${active}` : undefined}
                aria-autocomplete="list"
                spellCheck={false}
              />
              <ul id="cmdk-list" className="cmdk__list" role="listbox" aria-label="Commands">
                {results.map((command, index) => (
                  <li
                    key={command.id}
                    id={`cmd-${index}`}
                    role="option"
                    aria-selected={index === active}
                    className="cmdk__item"
                    onMouseMove={() => setActive(index)}
                    onClick={() => void runAt(index)}
                  >
                    <span className="cmdk__group">{command.group}</span>
                    <span className="cmdk__label">{command.label}</span>
                    {command.hint ? <span className="cmdk__hint">{command.hint}</span> : null}
                  </li>
                ))}
                {results.length === 0 ? <li className="cmdk__empty">Nothing matches “{query}”.</li> : null}
              </ul>
              <p className="cmdk__foot">
                <kbd>↑</kbd><kbd>↓</kbd> to move, <kbd>Enter</kbd> to open, <kbd>Esc</kbd> to close
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <div className="cmdk-toast" role="status" aria-live="polite" data-visible={Boolean(toast)}>
        {toast}
      </div>
    </>
  )
}

export function CommandPaletteTrigger() {
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

  return (
    <button
      type="button"
      className="cmdk-trigger"
      aria-label="Open command menu"
      aria-keyshortcuts="Control+K Meta+K"
      onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
    >
      <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd>
      <kbd>K</kbd>
    </button>
  )
}
