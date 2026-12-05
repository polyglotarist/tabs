import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
import { resetSessionCache } from '../lib/session'

afterEach(() => {
  cleanup()
  localStorage.clear()
  resetSessionCache()
})
