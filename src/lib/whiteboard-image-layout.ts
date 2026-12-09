/** Keep the source ratio after the canvas is scaled onto portrait or landscape paper. */
export function fitWhiteboardImage(
  source: { width: number; height: number },
  box: { width: number; height: number },
  paperScaleRatio = 1,
) {
  const aspect = source.width / source.height / paperScaleRatio
  const width = Math.min(box.width, box.height * aspect)
  return { width, height: width / aspect }
}

export function resizeWhiteboardImage(width: number, height: number, scale: number) {
  return { width: width * scale, height: height * scale }
}
