declare global {
/**
 * Nullable<T> is a type that allows null and undefined values.
 * @template T - Type of the value.
 */
  export type Nullable<T> = T | null | undefined

  /**
   * Optional<T> is a type that makes a property optional.
   * @template T - Type of the value.
   */
  export type Optional<T> = T | undefined
}
