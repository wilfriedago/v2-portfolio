import { describe, expect, it } from 'vitest'

import { IBMPlexMono, inter } from './fonts'

describe('font Configuration', () => {
  it('should configure Inter font correctly', () => {
    expect(inter).toMatchObject({
      preload: true,
      display: 'swap',
      variable: '--font-inter',
      weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
      style: 'normal',
      subsets: ['latin']
    })
  })

  it('should configure IBM Plex Mono font correctly', () => {
    expect(IBMPlexMono).toMatchObject({
      preload: true,
      display: 'swap',
      variable: '--font-ibm-plex-mono',
      weight: ['100', '200', '300', '400', '500', '600', '700'],
      style: 'normal',
      subsets: ['latin']
    })
  })

  it('should have correct variable names for Inter font', () => {
    expect(inter.variable).toBe('--font-inter')
  })

  it('should have correct variable names for IBM Plex Mono font', () => {
    expect(IBMPlexMono.variable).toBe('--font-ibm-plex-mono')
  })

  it('should preload Inter font', () => {
    expect(inter.preload).toBe(true)
  })

  it('should preload IBM Plex Mono font', () => {
    expect(IBMPlexMono.preload).toBe(true)
  })

  it('should use "swap" display strategy for Inter font', () => {
    expect(inter.display).toBe('swap')
  })

  it('should use "swap" display strategy for IBM Plex Mono font', () => {
    expect(IBMPlexMono.display).toBe('swap')
  })

  it('should have correct weight values for Inter font', () => {
    expect(inter.weight).toEqual(['100', '200', '300', '400', '500', '600', '700', '800', '900'])
  })

  it('should have correct weight values for IBM Plex Mono font', () => {
    expect(IBMPlexMono.weight).toEqual(['100', '200', '300', '400', '500', '600', '700'])
  })

  it('should have correct style for Inter font', () => {
    expect(inter.style).toBe('normal')
  })

  it('should have correct style for IBM Plex Mono font', () => {
    expect(IBMPlexMono.style).toBe('normal')
  })

  it('should have correct subsets for Inter font', () => {
    expect(inter.subsets).toEqual(['latin'])
  })

  it('should have correct subsets for IBM Plex Mono font', () => {
    expect(IBMPlexMono.subsets).toEqual(['latin'])
  })
})
