import { describe, expect, it } from 'vitest'
import { fitWhiteboardImage, resizeWhiteboardImage } from './whiteboard-image-layout'

describe('whiteboard image sizing', () => {
  it('fits a portrait scan without stretching or clipping it', () => {
    expect(fitWhiteboardImage({ width: 900, height: 1800 }, { width: 620, height: 760 }))
      .toEqual({ width: 380, height: 760 })
  })

  it('keeps the visible aspect ratio when the canvas is stretched to landscape', () => {
    const scaleRatio = 2
    const inserted = fitWhiteboardImage({ width: 1920, height: 1080 }, { width: 620, height: 760 }, scaleRatio)
    const resized = resizeWhiteboardImage(inserted.width, inserted.height, 0.6)
    expect(resized.width * scaleRatio / resized.height).toBeCloseTo(1920 / 1080)
    expect(inserted.width).toBeLessThanOrEqual(620)
    expect(inserted.height).toBeLessThanOrEqual(760)
  })
})
