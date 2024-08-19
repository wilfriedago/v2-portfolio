"use client"

import {
  AnimatePresence,
  type ForwardRefComponent,
  type HTMLMotionProps,
  motion,
  MotionConfig,
  type Transition,
  type Variant
} from "framer-motion"
import { XIcon } from "lucide-react"
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"

import { useClickOutside, useHasMounted } from "@/hooks"
import { cx } from "@/utils/cx"

interface DialogContextType {
  id: string
  isOpen: boolean
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  triggerRef: React.RefObject<HTMLDivElement>
}

const DialogContext = createContext<DialogContextType | null>(null)

const useDialog = () => {
  const context = useContext(DialogContext)
  if (!context) {
    throw new Error("useDialog must be used within a DialogProvider")
  }
  return context
}

type DialogProviderProps = React.PropsWithChildren<{ transition?: Transition }>

const DialogProvider = ({ children, transition }: Readonly<DialogProviderProps>) => {
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLDivElement>(null)

  const contextValue = useMemo(() => ({ isOpen, setIsOpen, id, triggerRef }), [isOpen, id])

  return (
    <DialogContext.Provider value={contextValue}>
      <MotionConfig transition={transition}>{children}</MotionConfig>
    </DialogContext.Provider>
  )
}

type DialogProps = React.PropsWithChildren<{ transition?: Transition }>

const Dialog = ({ children, transition }: Readonly<DialogProps>) => (
  <DialogProvider>
    <MotionConfig transition={transition}>{children}</MotionConfig>
  </DialogProvider>
)

type DialogTriggerProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLButtonElement, HTMLMotionProps<"button">>>

const DialogTrigger = ({ children, className, ref, ...props }: Readonly<DialogTriggerProps>) => {
  const { setIsOpen, isOpen, id } = useDialog()

  const handleClick = useCallback(() => {
    setIsOpen(!isOpen)
  }, [isOpen, setIsOpen])

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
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
      className={cx("relative cursor-pointer", className)}
      {...props}>
      {children}
    </motion.button>
  )
}

type DialogContentProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLDialogElement, HTMLMotionProps<"dialog">>>

const DialogContent = ({ children, className, ...props }: Readonly<DialogContentProps>) => {
  const { setIsOpen, isOpen, id, triggerRef } = useDialog()
  const containerRef = useRef<HTMLDialogElement>(null)
  const [firstFocusableElement, setFirstFocusableElement] = useState<HTMLElement | null>(null)
  const [lastFocusableElement, setLastFocusableElement] = useState<HTMLElement | null>(null)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false)
      }
      if (event.key === "Tab") {
        if (!firstFocusableElement || !lastFocusableElement) return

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

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [setIsOpen, firstFocusableElement, lastFocusableElement])

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden")

      const focusableElements = containerRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )

      if (focusableElements && focusableElements.length > 0) {
        setFirstFocusableElement(focusableElements[0] as HTMLElement)
        setLastFocusableElement(focusableElements[focusableElements.length - 1] as HTMLElement)
        ;(focusableElements[0] as HTMLElement).focus()
      }
    } else {
      document.body.classList.remove("overflow-hidden")
      triggerRef.current?.focus()
    }
  }, [isOpen, triggerRef])

  useClickOutside(containerRef, () => {
    if (isOpen) setIsOpen(false)
  })

  return (
    <motion.dialog
      ref={containerRef}
      layoutId={`dialog-${id}`}
      className={cx("overflow-hidden", className)}
      aria-modal="true"
      aria-labelledby={`dialog-title-${id}`}
      aria-describedby={`dialog-description-${id}`}
      {...props}>
      {children}
    </motion.dialog>
  )
}

type DialogContainerProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLDivElement, HTMLMotionProps<"div">>>

const DialogContainer = ({ children, className, ...props }: Readonly<DialogContainerProps>) => {
  const { isOpen, id } = useDialog()
  const hasMounted = useHasMounted()

  if (!hasMounted) return null

  return createPortal(
    <AnimatePresence initial={false} mode="sync">
      {isOpen && (
        <>
          <motion.div
            key={`backdrop-${id}`}
            className={cx("fixed inset-0 bg-black bg-opacity-50 z-40", className)}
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

type DialogTitleProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLHeadingElement, HTMLMotionProps<"h2">>>

const DialogTitle = ({ children, className, ...props }: Readonly<DialogTitleProps>) => {
  const { id } = useDialog()

  return (
    <motion.h2
      id={`dialog-title-${id}`}
      layout
      layoutId={`dialog-title-container-${id}`}
      className={cx("text-2xl font-semibold", className)}
      {...props}>
      {children}
    </motion.h2>
  )
}

type DialogSubtitleProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLParagraphElement, HTMLMotionProps<"p">>>

const DialogSubtitle = ({ children, className, ...props }: Readonly<DialogSubtitleProps>) => {
  const { id } = useDialog()

  return (
    <motion.p layoutId={`dialog-subtitle-container-${id}`} className={cx("text-lg font-medium", className)} {...props}>
      {children}
    </motion.p>
  )
}

type DialogDescriptionProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLParagraphElement, HTMLMotionProps<"p">>> & {
  disableLayoutAnimation?: boolean
  variants?: {
    initial: Variant
    animate: Variant
    exit: Variant
  }
}

const DialogDescription = ({ children, className, variants, disableLayoutAnimation, ...props }: Readonly<DialogDescriptionProps>) => {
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
      {...props}>
      {children}
    </motion.p>
  )
}

type DialogImageProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLImageElement, HTMLMotionProps<"img">>>

const DialogImage = ({ src, alt, className, ...props }: Readonly<DialogImageProps>) => {
  const { id } = useDialog()

  return <motion.img src={src} alt={alt} layoutId={`dialog-img-${id}`} className={cx("w-full h-auto", className)} {...props} />
}

type DialogCloseProps = React.ComponentPropsWithRef<ForwardRefComponent<HTMLButtonElement, HTMLMotionProps<"button">>> & {
  variants?: {
    initial: Variant
    animate: Variant
    exit: Variant
  }
}

const DialogClose = ({ children, className, variants, ...props }: Readonly<DialogCloseProps>) => {
  const { id, setIsOpen } = useDialog()

  const handleClose = useCallback(() => {
    setIsOpen(false)
  }, [setIsOpen])

  return (
    <motion.button
      key={`dialog-close-${id}`}
      type="button"
      aria-label="Close dialog"
      className={cx("absolute right-6 top-6", className)}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      onClick={handleClose}
      {...props}>
      {children ?? <XIcon size={24} />}
    </motion.button>
  )
}

export { Dialog, DialogClose, DialogContainer, DialogContent, DialogDescription, DialogImage, DialogSubtitle, DialogTitle, DialogTrigger }
