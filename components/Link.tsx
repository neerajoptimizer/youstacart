import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * next/link with background prefetching OFF.
 * Pages are static and load fast anyway; prefetching every visible link
 * (hundreds on a listing page) would multiply CDN requests per visitor.
 */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
