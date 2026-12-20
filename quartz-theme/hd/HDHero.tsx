// HyperDrive: opening of every page. A dark window with thin concentric circles,
// lit by a pure white light rising from its lower edge. The note's title sits in it.
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import { classNames } from "../../util/lang"

function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v)).filter((v) => v.trim() !== "")
  if (typeof value === "string" && value.trim() !== "") return [value]
  return []
}

const rings = (
  <svg class="hd-rings" viewBox="0 0 800 800" aria-hidden="true">
    <circle cx="400" cy="400" r="160" />
    <circle cx="400" cy="400" r="240" />
    <circle cx="400" cy="400" r="320" />
    <circle cx="400" cy="400" r="398" />
  </svg>
)

const HDHero: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
  const title = fileData.frontmatter?.title
  if (!title) return null
  const slug = fileData.slug ?? ""
  const isHome = slug === "index"
  const aliases = asList(fileData.frontmatter?.aliases).filter((a) => a !== title)

  return (
    <div class={classNames(displayClass, "hd-hero", isHome ? "hd-hero--home" : "")}>
      {rings}
      <div class="hd-hero__light" aria-hidden="true" />
      <div class="hd-hero__inner">
        <h1 class="hd-hero__title article-title">{title}</h1>
        {!isHome && aliases.length > 0 && <p class="hd-hero__aka">{aliases.join("  ·  ")}</p>}
      </div>
    </div>
  )
}

export default (() => HDHero) satisfies QuartzComponentConstructor
