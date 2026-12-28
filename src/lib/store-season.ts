/**
 * Seasonal store closure.
 *
 * Chuck asked on December 28, 2026 that no orders be placed until spring.
 * To reopen in Spring 2027, set IS_STORE_CLOSED to false. The banner, the
 * disabled Add to cart / checkout buttons, and the server-side order block
 * all read this one switch.
 */
export const IS_STORE_CLOSED = true;

/** Shown to shoppers while the store is closed. */
export const STORE_CLOSED_UNTIL = "Spring 2027";

export const STORE_CLOSED_MESSAGE =
  `Hogg's Heaven Farm is closed until ${STORE_CLOSED_UNTIL} and is not accepting orders right now.`;

export const STORE_CLOSED_CONTACT = "farm@hoggs.org";
