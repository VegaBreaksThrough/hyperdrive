// HyperDrive footer: one quiet line, the site's motto.
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

interface Options {
  motto: string
  links: Record<string, string>
}

export default ((opts: Options) => {
  const HDFooter: QuartzComponent = ({ displayClass }: QuartzComponentProps) => (
    <footer class={`hd-footer ${displayClass ?? ""}`}>
      <p class="hd-footer__motto">{opts.motto}</p>
      <ul class="hd-footer__links">
        {Object.entries(opts.links).map(([text, link]) => (
          <li>
            <a href={link}>{text}</a>
          </li>
        ))}
      </ul>
    </footer>
  )
  return HDFooter
}) satisfies QuartzComponentConstructor
