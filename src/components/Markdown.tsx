import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'

const components: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  ),
}

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose prose-invert max-w-none text-[15px] leading-relaxed text-neutral-300 sm:text-base prose-headings:font-semibold prose-headings:text-neutral-100 prose-h3:mt-6 prose-h3:mb-2 prose-h3:text-lg prose-p:my-3 prose-ul:my-2 prose-li:my-1 prose-li:marker:text-neutral-500 prose-strong:text-neutral-100 prose-em:text-muted prose-a:text-sky-400 prose-a:underline-offset-4 prose-code:rounded-md prose-code:bg-panel-hover prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:text-neutral-100 prose-code:before:content-none prose-code:after:content-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  )
}
