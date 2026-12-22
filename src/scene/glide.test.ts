import { expect, test } from "vitest"
import { letGo, push, startGlide, step, type Glide } from "./glide"

const last = 5
const rest = (glide: Glide, fps = 60) => {
  const path = [glide.at]
  let frames = 0
  while (!glide.resting && frames++ < fps * 5) {
    glide = step(glide, 1 / fps)
    path.push(glide.at)
  }
  return { glide, path, seconds: frames / fps }
}

test("one small scroll glides to the next planet without overshooting", () => {
  const { glide, path, seconds } = rest(letGo(push(startGlide(2), 0.12, last), last))
  expect(glide.at).toBe(3)
  expect(Math.max(...path)).toBeLessThanOrEqual(3)
  expect(path).toEqual([...path].sort((a, b) => a - b))
  expect(seconds).toBeLessThan(2)
})

test("a tremble settles back where it was", () => {
  expect(rest(letGo(push(startGlide(2), -0.05, last), last)).glide.at).toBe(2)
})

test("you can't scroll past the table or Saturn", () => {
  expect(rest(letGo(push(startGlide(0), -3, last), last)).glide.at).toBe(0)
  expect(rest(letGo(push(startGlide(4), 9, last), last)).glide.at).toBe(5)
})

test("the glide is the same on a slow and a fast screen", () => {
  const start = letGo(push(startGlide(1), 0.3, last), last)
  let [slow, fast] = [start, start]
  for (let i = 0; i < 15; i++) slow = step(slow, 1 / 30)
  for (let i = 0; i < 60; i++) fast = step(fast, 1 / 120)
  expect(slow.at).toBeCloseTo(fast.at, 6)
})

test("two slow clicks of a mouse wheel move one planet, not two", () => {
  let glide = letGo(push(startGlide(2), 0.14, last), last)
  for (let i = 0; i < 12; i++) glide = step(glide, 1 / 60)
  expect(rest(letGo(push(glide, 0.14, last), last)).glide.at).toBe(3)
})

test("scrolling back halfway turns you round", () => {
  let glide = letGo(push(startGlide(2), 0.14, last), last)
  for (let i = 0; i < 15; i++) glide = step(glide, 1 / 60)
  expect(rest(letGo(push(glide, -0.14, last), last)).glide.at).toBe(2)
})
