import type { ComponentPropsWithoutRef } from 'react'

type SiteLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'target' | 'rel'> & {
  href: string
}

function isExternalWebsite(href: string) {
  try {
    const destination = new URL(href, document.baseURI)
    return (destination.protocol === 'http:' || destination.protocol === 'https:')
      && destination.origin !== window.location.origin
  } catch {
    return false
  }
}

export function SiteLink({ href, ...props }: SiteLinkProps) {
  const external = isExternalWebsite(href)

  return (
    <a
      {...props}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    />
  )
}
