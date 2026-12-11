import { useEffect, useRef, type MouseEvent } from "react"
import { createPortal } from "react-dom"

type ConfirmModalProps = {
  open: boolean
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  confirmingLabel?: string
  isConfirming?: boolean
  onConfirm: () => void
  onCancel: () => void
}

const ConfirmModal = ({
  open,
  title,
  description,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  confirmingLabel = "Deleting...",
  isConfirming = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) => {
  const cancelButtonRef = useRef<HTMLButtonElement | null>(null)
  const previouslyFocusedRef = useRef<HTMLElement | null>(null)
  // Keep the latest handlers in a ref so the keydown/focus effect only runs on open/close.
  const handlersRef = useRef({ onCancel, isConfirming })

  useEffect(() => {
    handlersRef.current = { onCancel, isConfirming }
  }, [onCancel, isConfirming])

  useEffect(() => {
    if (!open) return

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null
    cancelButtonRef.current?.focus()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || handlersRef.current.isConfirming) return
      event.preventDefault()
      handlersRef.current.onCancel()
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow

      const previousElement = previouslyFocusedRef.current
      if (previousElement && document.contains(previousElement)) {
        previousElement.focus()
      }
    }
  }, [open])

  if (!open) return null

  const handleBackdropMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || isConfirming) return
    onCancel()
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={handleBackdropMouseDown}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
        aria-describedby={description ? "confirm-modal-description" : undefined}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#1F2128]"
      >
        <div className="flex flex-col gap-2">
          <h2 id="confirm-modal-title" className="text-lg font-bold text-gray-900 dark:text-gray-100">
            {title}
          </h2>
          {description && (
            <p id="confirm-modal-description" className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              {description}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            ref={cancelButtonRef}
            type="button"
            onClick={onCancel}
            disabled={isConfirming}
            className="min-h-11 rounded-xl px-4 font-semibold text-gray-700 transition duration-150 ease-out bg-gray-200 hover:bg-gray-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white/10 dark:text-gray-200 dark:hover:bg-white/15"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isConfirming}
            className="min-h-11 rounded-xl px-4 font-semibold text-white transition duration-150 ease-out bg-[rgb(251,44,54)] hover:bg-[rgb(220,36,46)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isConfirming ? confirmingLabel : confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default ConfirmModal
