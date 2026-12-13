import { describe, expect, it } from 'vitest'
import { stageBlend } from './stageBlend'

describe('stageBlend', () => {
  it('başta ilk aşama, sonda son aşama', () => {
    expect(stageBlend(0, 8)).toEqual({ a: 0, b: 1, mix: 0 })
    expect(stageBlend(1, 8)).toEqual({ a: 7, b: 7, mix: 0 })
  })
  it('aşama ortasında yarı yarıya karışır', () => {
    const { a, b, mix } = stageBlend(0.5 / 7, 8)
    expect([a, b]).toEqual([0, 1])
    expect(mix).toBeCloseTo(0.5, 5)
  })
  it('aşama başında bir süre sabit kalır', () => expect(stageBlend(0.1 / 7, 8).mix).toBe(0))
})
