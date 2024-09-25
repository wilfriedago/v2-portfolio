'use client'

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import {
  AnimatePresence,
  type ForwardRefComponent,
  type HTMLMotionProps,
  motion,
  MotionConfig,
  type Transition,
  type Variant
} from 'framer-motion'
import { XIcon } from 'lucide-react'

import { useClickOutside, useHasMounted } from '@/hooks'
import { cx } from '@/utils/cx'

type DialogContextType = {
  id: string
  isOpen: boolean
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  triggerRef: React.RefObject<HTMLDivElement>
}

const DialogContext = createContext<DialogContextType | null>(null)

function useDialog() {
  const context = useContext(DialogContext)
  if (!context) {
    throw new Error('useDialog must be used within a DialogProvider')
  }
  return context
}

type DialogProviderProps = React.PropsWithChildren<{ transition?: Transition }>

function DialogProvider({ children, transition }: DialogProviderProps) {
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLDivElement>(null)

  const contextValue = useMemo(() => ({ id, isOpen, setIsOpen, triggerRef }), [isOpen, id])

  return (
    <DialogContext.Provider value={contextValue}>
      <MotionConfig transition={transition}>{children}</MotionConfig>
    </DialogContext.Provider>
  )
}

type DialogProps = React.PropsWithChildren<{ transition?: Transition }>

function Dialog({ children, transition }: DialogProps) {
  return (
    <DialogProvider>
      <MotionConfig transition={transition}>{children}</MotionConfig>
    </DialogProvider>
  )
}

type DialogTriggerProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLButtonElement, HTMLMotionProps<'button'>>>

function DialogTrigger({ children, className, ref, ...props }: DialogTriggerProps) {
  const { id, isOpen, setIsOpen } = useDialog()

  const handleClick = useCallback(() => {
    setIsOpen(!isOpen)
  }, [isOpen, setIsOpen])

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        setIsOpen(!isOpen)
      }
    },
    [isOpen, setIsOpen]
  )

  return (
    <motion.button
      ref={ref}
      layoutId={`dialog-${id}`}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-controls={`dialog-content-${id}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cx('relative cursor-pointer', className)}
      {...props}
    >
      {children}
    </motion.button>
  )
}

type DialogContentProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLDialogElement, HTMLMotionProps<'dialog'>>>

function DialogContent({ children, className, ...props }: DialogContentProps) {
  const { id, isOpen, setIsOpen, triggerRef } = useDialog()
  const containerRef = useRef<HTMLDialogElement>(null)
  const [firstFocusableElement, setFirstFocusableElement] = useState<HTMLElement | null>(null)
  const [lastFocusableElement, setLastFocusableElement] = useState<HTMLElement | null>(null)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
      if (event.key === 'Tab') {
        if (!firstFocusableElement || !lastFocusableElement) {
          return
        }

        if (event.shiftKey) {
          if (document.activeElement === firstFocusableElement) {
            event.preventDefault()
            lastFocusableElement.focus()
          }
        } else if (document.activeElement === lastFocusableElement) {
          event.preventDefault()
          firstFocusableElement.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [setIsOpen, firstFocusableElement, lastFocusableElement])

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('overflow-hidden')

      const focusableElements: NodeListOf<HTMLElement> | undefined = containerRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )

      if (focusableElements && focusableElements.length > 0) {
        setFirstFocusableElement(focusableElements[0] as HTMLElement)
        setLastFocusableElement(focusableElements[-1] as HTMLElement)
        focusableElements[0]?.focus()
      }
    } else {
      document.body.classList.remove('overflow-hidden')
      triggerRef.current?.focus()
    }
  }, [isOpen, triggerRef])

  useClickOutside(containerRef, () => {
    if (isOpen) {
      setIsOpen(false)
    }
  })

  return (
    <motion.dialog
      ref={containerRef}
      layoutId={`dialog-${id}`}
      className={cx('overflow-hidden', className)}
      aria-modal="true"
      aria-labelledby={`dialog-title-${id}`}
      aria-describedby={`dialog-description-${id}`}
      {...props}
    >
      {children}
    </motion.dialog>
  )
}

type DialogContainerProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLDivElement, HTMLMotionProps<'div'>>>

function DialogContainer({ children, className, ...props }: DialogContainerProps) {
  const { id, isOpen } = useDialog()
  const hasMounted = useHasMounted()

  if (!hasMounted) {
    return null
  }

  return createPortal(
    <AnimatePresence initial={false} mode="sync">
      {isOpen && (
        <>
          <motion.div
            key={`backdrop-${id}`}
            className={cx('fixed inset-0 bg-black bg-opacity-50 z-40', className)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            {...props}
          />
          {/* TODO: Add focus trap */}
          <div className="fixed inset-0 z-50 flex items-center justify-center">{children as React.ReactElement}</div>
        </>
      )}
    </AnimatePresence>,
    document.body
  )
}

type DialogTitleProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLHeadingElement, HTMLMotionProps<'h2'>>>

function DialogTitle({ children, className, ...props }: DialogTitleProps) {
  const { id } = useDialog()

  return (
    <motion.h2
      id={`dialog-title-${id}`}
      layout
      layoutId={`dialog-title-container-${id}`}
      className={cx('text-2xl font-semibold', className)}
      {...props}
    >
      {children}
    </motion.h2>
  )
}

type DialogSubtitleProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLParagraphElement, HTMLMotionProps<'p'>>>

function DialogSubtitle({ children, className, ...props }: DialogSubtitleProps) {
  const { id } = useDialog()

  return (
    <motion.p layoutId={`dialog-subtitle-container-${id}`} className={cx('text-lg font-medium', className)} {...props}>
      {children}
    </motion.p>
  )
}

type DialogDescriptionProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLParagraphElement, HTMLMotionProps<'p'>>> & {
  disableLayoutAnimation?: boolean
  variants?: {
    initial: Variant
    animate: Variant
    exit: Variant
  }
}

function DialogDescription({ children, className, disableLayoutAnimation, variants, ...props }: DialogDescriptionProps) {
  const { id } = useDialog()

  return (
    <motion.p
      key={`dialog-description-${id}`}
      layoutId={disableLayoutAnimation ? undefined : `dialog-description-content-${id}`}
      variants={variants}
      className={className}
      initial="initial"
      animate="animate"
      exit="exit"
      id={`dialog-description-${id}`}
      {...props}
    >
      {children}
    </motion.p>
  )
}

type DialogImageProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLImageElement, HTMLMotionProps<'img'>>>

function DialogImage({ alt, className, src, ...props }: DialogImageProps) {
  const { id } = useDialog()

  return <motion.img src={src} alt={alt} layoutId={`dialog-img-${id}`} className={cx('w-full h-auto', className)} {...props} />
}

type DialogCloseProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLButtonElement, HTMLMotionProps<'button'>>> & {
  variants?: {
    initial: Variant
    animate: Variant
    exit: Variant
  }
}

function DialogClose({ children, className, variants, ...props }: DialogCloseProps) {
  const { id, setIsOpen } = useDialog()

  const handleClose = useCallback(() => {
    setIsOpen(false)
  }, [setIsOpen])

  return (
    <motion.button
      key={`dialog-close-${id}`}
      type="button"
      aria-label="Close dialog"
      className={cx('absolute right-6 top-6', className)}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      onClick={handleClose}
      {...props}
    >
      {children ?? <XIcon size={24} />}
    </motion.button>
  )
}

export { Dialog, DialogClose, DialogContainer, DialogContent, DialogDescription, DialogImage, DialogSubtitle, DialogTitle, DialogTrigger }
