import { PortableText as SanityPortableText, PortableTextComponents } from 'next-sanity'

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mb-4 leading-relaxed text-stone-700">{children}</p>,
    h2: ({ children }) => <h2 className="text-2xl font-serif font-semibold text-stone-900 mt-8 mb-3">{children}</h2>,
    h3: ({ children }) => <h3 className="text-xl font-serif font-semibold text-stone-900 mt-6 mb-2">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-amber-400 pl-4 italic text-stone-600 my-4">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc list-inside mb-4 space-y-1 text-stone-700">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal list-inside mb-4 space-y-1 text-stone-700">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-stone-900">{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ value, children }) => (
      <a href={value?.href} className="text-amber-700 underline hover:text-amber-900" target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  },
}

export default function PortableText({ value }: { value: unknown[] }) {
  return <SanityPortableText value={value as never} components={components} />
}
