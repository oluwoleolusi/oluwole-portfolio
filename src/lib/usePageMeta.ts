import { useEffect } from 'react'
import { siteUrl } from '../data/site'

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  document.querySelector(selector)?.setAttribute(attr, value)
}

/** Per-route title, description and canonical. Static OG tags in index.html cover link previews. */
export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    const url = `${siteUrl}${path}`
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', url)
  }, [title, description, path])
}
