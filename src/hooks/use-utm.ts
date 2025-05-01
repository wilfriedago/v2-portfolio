import { useSearchParams } from 'next/navigation'

/**
 * Represents the marketing parameters that can be used for tracking purposes.
 */
type MarketingParams = {
  /**
   * The source of the traffic (e.g., google, newsletter).
   * @default undefined
   * @example
   * ```typescript
   * source: 'google'
   * ```
   */
  source?: string
  /**
   * The medium of the traffic (e.g., cpc, email).
   * @default undefined
   * @example
   * ```typescript
   * medium: 'cpc'
   * ```
   */
  medium?: string
  /**
   * The name of the marketing campaign.
   * @default undefined
   * @example
   * ```typescript
   * campaign: 'spring_sale'
   * ```
   */
  campaign?: string
  /**
   * The keyword term for paid search campaigns.
   * @default undefined
   * @example
   * ```typescript
   * term: 'shoes'
   * ```
   */
  term?: string
  /**
   * The content used to differentiate similar content or links.
   * @default undefined
   * @example
   * ```typescript
   * content: 'cta_button'
   * ```
   */
  content?: string
}

/**
 * Extracts UTM parameters from a given URL.
 *
 * @param url - The URL string from which to extract UTM parameters.
 * @returns An object containing the extracted UTM parameters.
 *
 * @remarks
 * This function looks for the following UTM parameters in the URL's query string:
 * - `utm_source`, `source`, or `ref`
 * - `utm_term`
 * - `utm_medium`
 * - `utm_content`
 * - `utm_campaign`
 *
 * If a parameter is not found, its value in the returned object will be `undefined`.
 *
 * @example
 * ```typescript
 * const url = 'https://example.com?utm_source=google&utm_medium=cpc&utm_campaign=spring_sale';
 * const params = utm(url);
 * console.log(params);
 * // Output:
 * // {
 * //   term: undefined,
 * //   source: 'google',
 * //   medium: 'cpc',
 * //   content: undefined,
 * //   campaign: 'spring_sale'
 * // }
 * ```
 */
export function utm(url: string): MarketingParams {
  const urlObject = new URL(url)
  const urlParams = new URLSearchParams(urlObject.search)

  const utmSource = urlParams.get('utm_source') ?? urlParams.get('source') ?? urlParams.get('ref')
  const utmTerm = urlParams.get('utm_term')
  const utmMedium = urlParams.get('utm_medium')
  const utmContent = urlParams.get('utm_content')
  const utmCampaign = urlParams.get('utm_campaign')

  return {
    term: utmTerm ?? undefined,
    source: utmSource ?? undefined,
    medium: utmMedium ?? undefined,
    content: utmContent ?? undefined,
    campaign: utmCampaign ?? undefined
  }
}

/**
 * Custom hook to extract UTM parameters from the URL and keep them updated.
 *
 * @returns {MarketingParams} An object containing the UTM parameters.
 *
 * @remarks
 * This hook uses Next.js's useSearchParams hook to extract UTM parameters from the URL.
 * It automatically updates when the URL's search parameters change.
 *
 * @example
 * ```typescript
 * const utmParams = useUtm();
 * console.log(utmParams);
 * ```
 */
export function useUtm(): MarketingParams {
  const searchParams = useSearchParams()

  const utmSource = searchParams?.get('utm_source') ?? searchParams?.get('source') ?? searchParams?.get('ref')
  const utmTerm = searchParams?.get('utm_term')
  const utmMedium = searchParams?.get('utm_medium')
  const utmContent = searchParams?.get('utm_content')
  const utmCampaign = searchParams?.get('utm_campaign')

  return {
    term: utmTerm ?? undefined,
    source: utmSource ?? undefined,
    medium: utmMedium ?? undefined,
    content: utmContent ?? undefined,
    campaign: utmCampaign ?? undefined
  }
}

/**
 * Adds UTM parameters to a given URL.
 *
 * @param url - The original URL to which UTM parameters will be added.
 * @param utmParams - An object containing UTM parameters to be added to the URL.
 * @param utmParams.source - The source of the traffic (e.g., google, newsletter).
 * @param utmParams.medium - The medium of the traffic (e.g., cpc, email).
 * @param utmParams.campaign - The name of the marketing campaign.
 * @param utmParams.term - The keyword term for paid search campaigns.
 * @param utmParams.content - The content used to differentiate similar content or links.
 * @returns The URL with the added UTM parameters.
 */
export function addUtm(url: string, utmParams: MarketingParams): string {
  const urlObject = new URL(url)
  const urlParams = new URLSearchParams(urlObject.search)

  if (utmParams.source != null) {
    urlParams.set('utm_source', utmParams.source)
  }

  if (utmParams.medium != null) {
    urlParams.set('utm_medium', utmParams.medium)
  }

  if (utmParams.campaign != null) {
    urlParams.set('utm_campaign', utmParams.campaign)
  }

  if (utmParams.term != null) {
    urlParams.set('utm_term', utmParams.term)
  }

  if (utmParams.content != null) {
    urlParams.set('utm_content', utmParams.content)
  }

  urlObject.search = urlParams.toString()

  return urlObject.toString()
}

/**
 * Removes UTM parameters from a given URL.
 *
 * @param url - The URL string from which UTM parameters should be removed.
 * @returns The URL string without UTM parameters.
 */
export function removeUtm(url: string): string {
  const urlObject = new URL(url)
  const urlParams = new URLSearchParams(urlObject.search)

  urlParams.delete('utm_source')
  urlParams.delete('utm_medium')
  urlParams.delete('utm_campaign')
  urlParams.delete('utm_term')
  urlParams.delete('utm_content')

  urlObject.search = urlParams.toString()

  return urlObject.toString()
}
