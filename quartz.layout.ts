import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
// HyperDrive components: kept in the HyperDrive repo (quartz-theme/hd), copied here by the deploy workflow.
import HDHero from "./quartz/components/hd/HDHero"
import HDFooter from "./quartz/components/hd/HDFooter"

// HyperDrive layout (design v8: Co-Star, Frequency Breathwork, Raycast).
// Every page opens on HDHero, a dark window lit from below; the rest stays quiet.

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: HDFooter({
    motto: "Escape velocity to leave the maze",
    links: {
      GitHub: "https://github.com/VegaBreaksThrough/hyperdrive",
    },
  }),
}

const tools = Component.Flex({
  components: [
    { Component: Component.Search(), grow: true },
    { Component: Component.Darkmode() },
    { Component: Component.ReaderMode() },
  ],
})

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    HDHero(),
    Component.TagList(),
  ],
  left: [Component.PageTitle(), Component.MobileOnly(Component.Spacer()), tools, Component.Explorer()],
  right: [
    Component.Graph({
      // Calmer local graph: no tag nodes, tighter, centred.
      localGraph: { showTags: false, enableRadial: true, scale: 1.2, linkDistance: 26, repelForce: 0.4, fontSize: 0.55, focusOnHover: true },
      globalGraph: { showTags: false },
    }),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), HDHero()],
  left: [Component.PageTitle(), Component.MobileOnly(Component.Spacer()), tools, Component.Explorer()],
  right: [],
}
