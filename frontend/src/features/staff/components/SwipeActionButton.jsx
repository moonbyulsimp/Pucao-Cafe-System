import { useRef, useState } from 'react'
import { Icon } from '../../../components/ui/index'

const TRIGGER_RATIO = 0.65
const TRACK_PADDING = 4

/**
 * Swipeable action control for advancing (swipe right) or undoing (swipe left) an order status.
 */
export function SwipeActionButton({
  advanceLabel,
  undoLabel,
  canAdvance,
  canUndo,
  disabled = false,
  busy = false,
  onAdvance,
  onUndo,
}) {
  const trackRef = useRef(null)
  const thumbRef = useRef(null)
  const dragState = useRef(null)

  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  if (!canAdvance && !canUndo) return null

  const mode = canAdvance && canUndo ? 'both' : canAdvance ? 'right-only' : 'left-only'
  const isLocked = disabled || busy

  function getBounds() {
    const trackWidth = trackRef.current?.clientWidth || 280
    const thumbWidth = thumbRef.current?.offsetWidth || 130
    const available = Math.max(0, trackWidth - thumbWidth - TRACK_PADDING * 2)

    if (mode === 'both') {
      const half = available / 2
      return { minX: -half, maxX: half }
    }
    if (mode === 'right-only') {
      return { minX: 0, maxX: available }
    }
    return { minX: -available, maxX: 0 }
  }

  function handlePointerDown(event) {
    if (isLocked) return
    if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') return

    const bounds = getBounds()
    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      ...bounds,
    }
    setIsDragging(true)
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  function handlePointerMove(event) {
    const state = dragState.current
    if (!state || state.pointerId !== event.pointerId) return

    const delta = event.clientX - state.startX
    const clamped = Math.max(state.minX, Math.min(state.maxX, delta))
    setDragX(clamped)
  }

  function finishDrag(event) {
    const state = dragState.current
    if (!state || state.pointerId !== event.pointerId) return

    const delta = event.clientX - state.startX
    const clamped = Math.max(state.minX, Math.min(state.maxX, delta))

    dragState.current = null
    setIsDragging(false)
    setDragX(0)

    if (canAdvance && state.maxX > 0 && clamped >= state.maxX * TRIGGER_RATIO) {
      onAdvance?.()
    } else if (canUndo && state.minX < 0 && clamped <= state.minX * TRIGGER_RATIO) {
      onUndo?.()
    }
  }

  function handleKeyDown(event) {
    if (isLocked) return
    if (event.key === 'ArrowRight' && canAdvance) {
      event.preventDefault()
      onAdvance?.()
    } else if (event.key === 'ArrowLeft' && canUndo) {
      event.preventDefault()
      onUndo?.()
    }
  }

  const direction = dragX > 4 ? 'right' : dragX < -4 ? 'left' : ''
  const thumbLabel = busy
    ? 'Updating...'
    : mode === 'both'
      ? 'Swipe'
      : mode === 'right-only'
        ? advanceLabel
        : undoLabel

  const ariaParts = []
  if (canAdvance) ariaParts.push(`Swipe right or press Right Arrow to ${advanceLabel}`)
  if (canUndo) ariaParts.push(`Swipe left or press Left Arrow to ${undoLabel}`)

  return (
    <div
      ref={trackRef}
      className={`swipe-action mode-${mode}${direction ? ` dragging-${direction}` : ''}${isLocked ? ' is-disabled' : ''}`}
      role="group"
      tabIndex={isLocked ? -1 : 0}
      aria-label={ariaParts.join('. ')}
      aria-disabled={isLocked}
      onKeyDown={handleKeyDown}
    >
      <div className="swipe-action-hints" aria-hidden="true">
        <span className="swipe-hint-left">
          {canUndo ? `← ${undoLabel}` : ''}
        </span>
        <span className="swipe-hint-right">
          {canAdvance ? `${advanceLabel} →` : ''}
        </span>
      </div>

      <div
        ref={thumbRef}
        className={`swipe-action-thumb${isDragging ? ' is-dragging' : ''}`}
        style={
          mode === 'both'
            ? { transform: `translateX(calc(-50% + ${dragX}px))` }
            : { transform: `translateX(${dragX}px)` }
        }
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        {canUndo && (
          <span className="swipe-chevron-left" aria-hidden="true">
            <Icon name="chevron" size={14} />
          </span>
        )}
        <span>{thumbLabel}</span>
        {canAdvance && <Icon name="chevron" size={14} />}
      </div>
    </div>
  )
}
