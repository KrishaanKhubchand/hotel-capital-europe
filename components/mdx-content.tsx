"use client"

import * as runtime from 'react/jsx-runtime'
import { useMemo } from 'react'

interface MDXContentProps {
  code: string
  preview?: boolean
}

// MDX components for styling
const mdxComponents = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      className="font-serif text-3xl font-bold text-stone-900 mt-10 mb-4"
      style={{ fontFamily: "Crimson Text, serif" }}
      {...props}
    />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="font-serif text-2xl font-bold text-stone-900 mt-12 mb-4"
      style={{ fontFamily: "Crimson Text, serif" }}
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="font-serif text-xl font-bold text-stone-900 mt-8 mb-3"
      style={{ fontFamily: "Crimson Text, serif" }}
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-lg text-stone-700 leading-relaxed mb-6" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="my-6 space-y-3" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="my-6 space-y-3 list-decimal pl-6" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="text-lg text-stone-700 leading-relaxed pl-2" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="border-l-4 border-stone-300 pl-6 my-8 italic"
      {...props}
    />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-stone-900" {...props} />
  ),
  em: (props: React.HTMLAttributes<HTMLElement>) => (
    <em className="italic" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-stone-900 underline hover:text-stone-600 transition-colors" {...props} />
  ),
  hr: () => (
    <hr className="my-8 border-t border-stone-200" />
  ),
}

function useMDXComponent(code: string) {
  return useMemo(() => {
    const fn = new Function('_runtime', code)
    const { default: MDXContent } = fn(runtime)
    return MDXContent
  }, [code])
}

export function MDXContent({ code, preview = false }: MDXContentProps) {
  const Component = useMDXComponent(code)

  if (preview) {
    // For preview, we render but limit visible content via CSS
    return (
      <div className="mdx-preview">
        <Component components={mdxComponents} />
      </div>
    )
  }

  return <Component components={mdxComponents} />
}
