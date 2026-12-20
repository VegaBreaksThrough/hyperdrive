import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

const config: QuartzConfig = {
  configuration: {
    pageTitle: "HyperDrive",
    pageTitleSuffix: " | HyperDrive",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: "vegabreaksthrough.github.io/hyperdrive",
    ignorePatterns: ["private", "templates", ".obsidian", ".trash", "quartz-theme"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      // HyperDrive design v8: thin serif titles (Cormorant), serif reading text (Newsreader).
      typography: {
        header: { name: "Cormorant", weights: [300, 400, 500] },
        body: { name: "Newsreader", weights: [400, 500], includeItalic: true },
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#F7F7F8",
          lightgray: "#E4E4E8",
          gray: "#8A8A93",
          darkgray: "#2C2C31",
          dark: "#0B0B0E",
          secondary: "#0B0B0E",
          tertiary: "#4757D1",
          highlight: "rgba(11, 11, 14, 0.04)",
          textHighlight: "rgba(71, 87, 209, 0.16)",
        },
        darkMode: {
          light: "#08080A",
          lightgray: "#1C1C21",
          gray: "#6F6F78",
          darkgray: "#C9C9CF",
          dark: "#F4F4F2",
          secondary: "#F4F4F2",
          tertiary: "#B9C3FF",
          highlight: "rgba(255, 255, 255, 0.05)",
          textHighlight: "rgba(185, 195, 255, 0.22)",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
