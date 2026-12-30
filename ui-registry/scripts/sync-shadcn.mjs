import { mkdir, readFile, rm, writeFile } from "node:fs/promises"
import path from "node:path"

const AI_ELEMENTS = [
  "terminal",
  "tool",
  "context",
  "file-tree",
  "inline-citation",
  "message",
  "model-selector",
  "plan",
  "prompt-input",
  "queue",
  "reasoning",
  "sources",
  "stack-trace",
  "subagent",
  "suggestion",
  "task",
]

const AI_ELEMENTS_DOCS = "https://ui.shadcn.com/docs/ai-elements/base"

const ROOT = path.resolve(import.meta.dirname, "..")
const NAMESPACE = "@pico"
const STYLE_DIR = "registry/default"
const BASE_STYLE = "base-nova"
const SOURCE = `https://ui.shadcn.com/r/styles/${BASE_STYLE}`
const REPO = "shadcn-ui/ui"
const REPO_REF = "main"
const BASE_REPO_DIR = "apps/v4/registry/bases/base"
const OLD_SOURCE = "new-york-v4"

// Category order mirrors the shadcn docs sidebar. Every base default from the
// repo is listed here so it gets a title, description and category.
const CATALOG = [
  [
    "Form & Input",
    [
      ["field", "Field", "Field component for form inputs with labels and error messages."],
      ["button", "Button", "Button component with multiple variants."],
      ["button-group", "Button Group", "Group multiple buttons together."],
      ["input", "Input", "Text input component."],
      ["input-group", "Input Group", "Input component with prefix and suffix addons."],
      ["input-otp", "Input OTP", "One-time password input component."],
      ["textarea", "Textarea", "Multi-line text input component."],
      ["checkbox", "Checkbox", "Checkbox input component."],
      ["radio-group", "Radio Group", "Radio button group component."],
      ["select", "Select", "Select dropdown component."],
      ["native-select", "Native Select", "Styled native HTML select element."],
      ["switch", "Switch", "Toggle switch component."],
      ["slider", "Slider", "Slider input component."],
      ["calendar", "Calendar", "Calendar component for date selection."],
      ["date-picker", "Date Picker", "Date picker component combining a button and calendar."],
      ["combobox", "Combobox", "Searchable select component with autocomplete."],
      ["label", "Label", "Form label component."],
    ],
  ],
  [
    "Layout & Navigation",
    [
      ["accordion", "Accordion", "Collapsible accordion component."],
      ["breadcrumb", "Breadcrumb", "Breadcrumb navigation component."],
      ["navigation-menu", "Navigation Menu", "Accessible navigation menu with dropdowns."],
      ["sidebar", "Sidebar", "Collapsible sidebar component for app layouts."],
      ["tabs", "Tabs", "Tabbed interface component."],
      ["separator", "Separator", "Visual divider between content sections."],
      ["scroll-area", "Scroll Area", "Custom scrollable area with styled scrollbars."],
      ["resizable", "Resizable", "Resizable panel layout component."],
    ],
  ],
  [
    "Overlays & Dialogs",
    [
      ["dialog", "Dialog", "Modal dialog component."],
      ["alert-dialog", "Alert Dialog", "Alert dialog for confirmation prompts."],
      ["sheet", "Sheet", "Slide-out panel component (drawer)."],
      ["drawer", "Drawer", "Mobile-friendly drawer component using Vaul."],
      ["popover", "Popover", "Floating popover component."],
      ["tooltip", "Tooltip", "Tooltip component for additional context."],
      ["hover-card", "Hover Card", "Card that appears on hover."],
      ["context-menu", "Context Menu", "Right-click context menu."],
      ["dropdown-menu", "Dropdown Menu", "Dropdown menu component."],
      ["menubar", "Menubar", "Horizontal menubar component."],
      ["command", "Command", "Command palette component (cmdk)."],
    ],
  ],
  [
    "Feedback & Status",
    [
      ["alert", "Alert", "Alert component for messages and notifications."],
      ["toast", "Toast", "A succinct message that is displayed temporarily."],
      ["sonner", "Sonner", "Opinionated toast component for React."],
      ["progress", "Progress", "Progress bar component."],
      ["spinner", "Spinner", "Loading spinner component."],
      ["skeleton", "Skeleton", "Skeleton loading placeholder."],
      ["badge", "Badge", "Badge component for labels and status indicators."],
      ["empty", "Empty", "Empty state component for no data scenarios."],
    ],
  ],
  [
    "Display & Media",
    [
      ["avatar", "Avatar", "Avatar component for user profiles."],
      ["card", "Card", "Card container component."],
      ["table", "Table", "Table component for displaying data."],
      ["data-table", "Data Table", "Data table component built with TanStack Table."],
      ["chart", "Chart", "Chart components using Recharts."],
      ["carousel", "Carousel", "Carousel component using Embla Carousel."],
      ["aspect-ratio", "Aspect Ratio", "Container that maintains aspect ratio."],
      ["typography", "Typography", "Typography styles and components."],
      ["item", "Item", "Generic item component for lists and menus."],
      ["kbd", "Kbd", "Keyboard shortcut display component."],
    ],
  ],
  [
    "AI",
    [
      ["attachment", "Attachment", "Displays a file or image attachment with media, metadata, upload state, and actions."],
      ["bubble", "Bubble", "Displays conversational content in a message bubble."],
      ["code-block", "Code Block", "Displays code, terminal output and diffs with an optional header, line numbers and a copy button."],
      ["marker", "Marker", "Displays an inline status, system note, bordered row, or labeled separator in a conversation."],
      ["message", "Message", "Displays a message in a conversation, with optional avatar, header, footer, and alignment."],
      ["message-scroller", "Message Scroller", "A chat scroll container that anchors turns and follows streamed responses."],
      ["questionnaire", "Questionnaire", "A multi-step questionnaire with single-choice, multiple-choice, freeform, and skippable questions."],
      ["trace", "Trace", "The building block for reasoning, tool calls, sources and more."],
      ["markdown", "Markdown", "Renders streamed markdown with Streamdown and Code Block."],
      ["ai-helpers", "AI Helpers", "Mock chat helper used by the AI Elements components."],
    ],
  ],
  [
    "AI Elements",
    AI_ELEMENTS.map((slug) => [`ai-${slug}`, "", ""]),
  ],
  [
    "Misc",
    [
      ["collapsible", "Collapsible", "Collapsible container component."],
      ["toggle", "Toggle", "Toggle button component."],
      ["toggle-group", "Toggle Group", "Group of toggle buttons."],
      ["pagination", "Pagination", "Pagination component for lists and tables."],
      ["direction", "Direction", "Text direction provider for RTL support."],
    ],
  ],
  [
    "Dark Mode",
    [
      ["theme-provider", "Theme Provider", "Theme provider for light, dark and system themes in Vite React apps."],
      ["mode-toggle", "Mode Toggle", "Dropdown button that switches between light, dark and system themes."],
    ],
  ],
  [
    "Utilities",
    [
      ["utils", "Utils", "Utility helpers for merging Tailwind classes."],
      ["use-mobile", "Use Mobile", "Hook that reports whether the viewport is below the mobile breakpoint."],
      ["use-highlighted-code", "Use Highlighted Code", "Hook that highlights code with Shiki for the Code Block component."],
    ],
  ],
  [
    "Examples",
    [["hello-world", "Hello World", "A simple hello world component that renders the button item."]],
  ],
  [
    "Hooks",
    [["use-counter", "Use Counter", "A small counter hook with increment, decrement and reset."]],
  ],
]

const catalog = new Map()
for (const [category, entries] of CATALOG) {
  for (const [name, title, description] of entries) {
    catalog.set(name, { name, title, description, category })
  }
}

// Items that are not part of the base defaults: shadcn examples and the Vite
// docs snippets, adapted to the Base UI components.
const EXAMPLE_ITEMS = {
  "date-picker": {
    source: "date-picker-demo",
    title: "Date Picker",
    description:
      "Date picker component combining a button and calendar.",
    category: "Form & Input",
    registryDependencies: ["button", "calendar", "popover"],
    rename: ["DatePickerDemo", "DatePicker"],
    transforms: [
      [
        /<PopoverTrigger asChild>\s*<Button([^>]*)>([\s\S]*?)<\/Button>\s*<\/PopoverTrigger>/,
        "<PopoverTrigger render={<Button$1 />}>$2</PopoverTrigger>",
      ],
      [/\n\s*initialFocus/, ""],
    ],
  },
  "data-table": {
    source: "data-table-demo",
    title: "Data Table",
    description: "Data table component built with TanStack Table.",
    category: "Display & Media",
    registryDependencies: [
      "button",
      "checkbox",
      "dropdown-menu",
      "input",
      "table",
    ],
    rename: ["DataTableDemo", "DataTable"],
    transforms: [
      [
        /<DropdownMenuTrigger asChild>\s*<Button([^>]*)>([\s\S]*?)<\/Button>\s*<\/DropdownMenuTrigger>/g,
        "<DropdownMenuTrigger render={<Button$1 />}>$2</DropdownMenuTrigger>",
      ],
      [
        /checked=\{\s*table\.getIsAllPageRowsSelected\(\) \|\|\s*\(table\.getIsSomePageRowsSelected\(\) && "indeterminate"\)\s*\}/g,
        `checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() &&
          !table.getIsAllPageRowsSelected()
        }`,
      ],
    ],
  },
  typography: {
    source: "typography-demo",
    title: "Typography",
    description: "Typography styles and components.",
    category: "Display & Media",
    registryDependencies: [],
    rename: ["TypographyDemo", "Typography"],
    transforms: [],
  },
}

const LOCAL_ITEMS = {
  markdown: {
    category: "AI",
    file: "markdown/markdown.tsx",
    type: "registry:component",
    fileType: "registry:component",
    content: `"use client"

import * as React from "react"
import { cn } from "cn"
import {
  Streamdown,
  useIsCodeFenceIncomplete,
  type ExtraProps,
} from "streamdown"

import { useHighlightedCode } from "@/registry/default/hooks/use-highlighted-code"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/registry/default/ui/code-block"

function MarkdownCodeBlock({
  code,
  language,
}: {
  code: string
  language: string
}) {
  // True while the closing fence has not arrived yet.
  const incomplete = useIsCodeFenceIncomplete()
  const lines = useHighlightedCode(code, language)

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>{language || "text"}</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} disabled={incomplete} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

function MarkdownCode({
  node,
  className,
  children,
  ...props
}: React.ComponentProps<"code"> & ExtraProps) {
  // Streamdown marks fenced code with data-block. Inline code stays inline.
  if (!("data-block" in props)) {
    return (
      <code
        className={cn(
          "rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.9em]",
          className
        )}
        {...props}
      >
        {children}
      </code>
    )
  }

  return (
    <MarkdownCodeBlock
      code={typeof children === "string" ? children : ""}
      language={/language-(\\S+)/.exec(className ?? "")?.[1] ?? ""}
    />
  )
}

// Streamdown memoizes on components, so keep the default stable.
const DEFAULT_COMPONENTS = { code: MarkdownCode }

function Markdown({
  className,
  components = DEFAULT_COMPONENTS,
  controls = false,
  ...props
}: React.ComponentProps<typeof Streamdown>) {
  return (
    <Streamdown
      data-slot="markdown"
      components={components}
      controls={controls}
      className={cn("w-full min-w-0 overflow-hidden", className)}
      {...props}
    />
  )
}

export { Markdown }
`,
    dependencies: ["cn", "streamdown"],
    registryDependencies: ["use-highlighted-code", "code-block"],
  },
  "ai-helpers": {
    category: "AI",
    file: "lib/ai.ts",
    type: "registry:lib",
    fileType: "registry:lib",
    content: `import type { UIMessage } from "ai"

export * from "@shadcn/helpers/ai-sdk"

export function getMessageText(message: Pick<UIMessage, "parts">) {
  return message.parts.reduce(
    (text, part) => (part.type === "text" ? text + part.text : text),
    ""
  )
}
`,
    dependencies: ["@shadcn/helpers", "ai"],
    registryDependencies: [],
  },
  "theme-provider": {
    category: "Dark Mode",
    file: "theme-provider.tsx",
    content: `import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light" | "system"

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "vite-ui-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(storageKey) as Theme) || defaultTheme
  )

  useEffect(() => {
    const root = window.document.documentElement

    root.classList.remove("light", "dark")

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light"

      root.classList.add(systemTheme)
      return
    }

    root.classList.add(theme)
  }, [theme])

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      localStorage.setItem(storageKey, theme)
      setTheme(theme)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
`,
    dependencies: [],
    registryDependencies: [],
  },
  "mode-toggle": {
    category: "Dark Mode",
    file: "mode-toggle.tsx",
    content: `import { Moon, Sun } from "lucide-react"

import { Button } from "@/registry/default/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu"
import { useTheme } from "@/registry/default/theme-provider/theme-provider"

export function ModeToggle() {
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="outline" size="icon" />}
      >
        <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        <span className="sr-only">Toggle theme</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
`,
    dependencies: ["lucide-react"],
    registryDependencies: ["button", "dropdown-menu", "theme-provider"],
  },
  "hello-world": {
    category: "Examples",
    file: "hello-world/hello-world.tsx",
    type: "registry:block",
    fileType: "registry:component",
    content: `import { Button } from "@/registry/default/ui/button"

export function HelloWorld() {
  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-2xl font-bold">Hello World</h1>
      <Button>Click me</Button>
    </div>
  )
}
`,
    dependencies: [],
    registryDependencies: ["button"],
  },
  "use-counter": {
    category: "Hooks",
    file: "use-counter.ts",
    type: "registry:hook",
    fileType: "registry:hook",
    content: `import * as React from "react"

export function useCounter(initial = 0) {
  const [count, setCount] = React.useState(initial)

  return {
    count,
    increment: () => setCount((c) => c + 1),
    decrement: () => setCount((c) => c - 1),
    reset: () => setCount(initial),
  }
}
`,
    dependencies: [],
    registryDependencies: [],
  },
}

const fetched = new Map()

async function fetchItem(sourceName) {
  if (fetched.has(sourceName)) return fetched.get(sourceName)
  const res = await fetch(`${SOURCE}/${sourceName}.json`)
  if (!res.ok) {
    throw new Error(`Failed to fetch ${sourceName}: ${res.status}`)
  }
  const item = await res.json()
  fetched.set(sourceName, item)
  for (const dep of item.registryDependencies ?? []) {
    if (dep.startsWith("@") || dep.includes("/")) continue
    if (dep !== item.name) await fetchItem(dep)
  }
  return item
}

async function fetchOldExample(sourceName) {
  const res = await fetch(
    `https://ui.shadcn.com/r/styles/${OLD_SOURCE}/${sourceName}.json`
  )
  if (!res.ok) {
    throw new Error(`Failed to fetch example ${sourceName}: ${res.status}`)
  }
  return res.json()
}

async function getRepoBaseDefaults() {
  const headers = { "User-Agent": "pico-ui-registry-sync" }
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }
  const res = await fetch(
    `https://api.github.com/repos/${REPO}/git/trees/${REPO_REF}?recursive=1`,
    { headers }
  )
  if (!res.ok) {
    throw new Error(`Failed to read ${REPO} tree: ${res.status}`)
  }
  const { tree } = await res.json()

  const namesIn = (dir, ext) =>
    tree
      .filter(
        (entry) =>
          entry.type === "blob" &&
          entry.path.startsWith(`${BASE_REPO_DIR}/${dir}/`) &&
          entry.path.endsWith(ext) &&
          !path.basename(entry.path).startsWith("_")
      )
      .map((entry) => path.basename(entry.path, ext))

  return [...new Set([...namesIn("ui", ".tsx"), ...namesIn("hooks", ".ts"), ...namesIn("lib", ".ts")])]
}

async function writeItemFiles(name, files) {
  const written = []
  for (const file of files) {
    const relativePath = file.path.replace(
      `registry/${BASE_STYLE}/`,
      `${STYLE_DIR}/`
    )
    const content = (file.content ?? "")
      .replaceAll(`@/registry/${BASE_STYLE}/`, "@/registry/default/")
      .replaceAll("@/registry/bases/base/", "@/registry/default/")
    await mkdir(path.join(ROOT, path.dirname(relativePath)), { recursive: true })
    await writeFile(path.join(ROOT, relativePath), content)
    written.push({
      path: relativePath,
      type: file.type === "registry:example" ? "registry:component" : file.type,
    })
  }
  return written
}

async function main() {
  const repoDefaults = await getRepoBaseDefaults()
  console.log(`Found ${repoDefaults.length} base defaults in ${REPO}`)

  await rm(path.join(ROOT, "registry"), { recursive: true, force: true })

  const items = []
  const emitted = new Set()

  // Every repo base default must be covered by the catalog.
  for (const name of repoDefaults) {
    if (!catalog.has(name)) {
      const title = name
        .split("-")
        .map((part) => part[0].toUpperCase() + part.slice(1))
        .join(" ")
      catalog.set(name, {
        name,
        title,
        description: `Base default item from ${REPO}.`,
        category: "Other",
      })
      CATALOG.push(["Other", []])
      CATALOG[CATALOG.length - 1][1].push([name, title, `Base default item from ${REPO}.`])
    }
  }

  for (const [category, entries] of CATALOG) {
    for (const [name, title, description] of entries) {
      if (name.startsWith("ai-") && AI_ELEMENTS.includes(name.slice(3))) {
        const slug = name.slice(3)
        const res = await fetch(`${AI_ELEMENTS_DOCS}/${slug}.md`)
        if (!res.ok) {
          throw new Error(`Failed to fetch AI element ${slug}: ${res.status}`)
        }
        const markdown = await res.text()
        const frontmatter = markdown.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ""
        const docTitle = frontmatter.match(/^title:\s*(.+)$/m)?.[1]?.trim() ?? slug
        const docDescription =
          frontmatter.match(/^description:\s*(.+)$/m)?.[1]?.trim() ?? ""
        const code = markdown.match(/```tsx[^\n]*\n([\s\S]*?)```/)?.[1]
        if (!code) {
          throw new Error(`No tsx example found for AI element ${slug}`)
        }
        const content = code
          .replaceAll("@/components/ui/", "@/registry/default/ui/")
          .replaceAll(
            "@/components/markdown",
            "@/registry/default/markdown/markdown"
          )
          .replaceAll("@/lib/ai", "@/registry/default/lib/ai")

        const relativePath = `${STYLE_DIR}/ai-elements/${slug}.tsx`
        await mkdir(path.join(ROOT, path.dirname(relativePath)), { recursive: true })
        await writeFile(path.join(ROOT, relativePath), content)

        const deps = new Set()
        for (const match of content.matchAll(
          /@\/registry\/default\/ui\/([a-z0-9-]+)/g
        )) {
          deps.add(match[1])
        }
        if (content.includes("@/registry/default/markdown/markdown")) {
          deps.add("markdown")
        }
        if (content.includes("@/registry/default/lib/ai")) {
          deps.add("ai-helpers")
        }

        items.push({
          name,
          type: "registry:block",
          title: docTitle,
          description: docDescription,
          categories: ["AI Elements"],
          registryDependencies: [...deps].sort().map((dep) => `${NAMESPACE}/${dep}`),
          files: [
            {
              path: relativePath,
              type: "registry:component",
              target: `@components/ai-elements/${slug}.tsx`,
            },
          ],
        })
        emitted.add(name)
        continue
      }

      if (LOCAL_ITEMS[name]) {
        const local = LOCAL_ITEMS[name]
        const relativePath = `${STYLE_DIR}/${local.file}`
        await mkdir(path.join(ROOT, path.dirname(relativePath)), { recursive: true })
        await writeFile(path.join(ROOT, relativePath), local.content)
        const fileType = local.fileType ?? "registry:component"
        items.push({
          name,
          type: local.type ?? "registry:component",
          title,
          description,
          categories: [category],
          ...(local.dependencies.length ? { dependencies: local.dependencies } : {}),
          ...(local.registryDependencies.length
            ? {
                registryDependencies: local.registryDependencies.map(
                  (dep) => `${NAMESPACE}/${dep}`
                ),
              }
            : {}),
          files: [
            {
              path: relativePath,
              type: fileType,
            },
          ],
        })
        emitted.add(name)
        continue
      }

      if (EXAMPLE_ITEMS[name]) {
        const example = EXAMPLE_ITEMS[name]
        const source = await fetchOldExample(example.source)
        const files = []
        for (const file of source.files ?? []) {
          let content = file.content ?? ""
          content = content
            .replaceAll(`@/registry/${OLD_SOURCE}/`, "@/registry/default/")
            .replaceAll("function " + example.rename[0] + "(", "function " + example.rename[1] + "(")
          for (const [pattern, replacement] of example.transforms) {
            content = content.replace(pattern, replacement)
          }
          const relativePath = `${STYLE_DIR}/${name}/${name}.tsx`
          await mkdir(path.join(ROOT, path.dirname(relativePath)), { recursive: true })
          await writeFile(path.join(ROOT, relativePath), content)
          files.push({
            path: relativePath,
            type: file.type === "registry:example" ? "registry:component" : file.type,
          })
        }
        items.push({
          name,
          type: "registry:component",
          title,
          description,
          categories: [category],
          ...(source.dependencies?.length ? { dependencies: source.dependencies } : {}),
          registryDependencies: example.registryDependencies.map(
            (dep) => `${NAMESPACE}/${dep}`
          ),
          files,
        })
        emitted.add(name)
        continue
      }

      const source = await fetchItem(name)
      const files = await writeItemFiles(name, source.files ?? [])
      const registryDependencies = (source.registryDependencies ?? [])
        .filter((dep) => dep !== name)
        .map((dep) => `${NAMESPACE}/${dep}`)

      items.push({
        name,
        type: source.type,
        title,
        description,
        categories: [category],
        ...(source.dependencies?.length ? { dependencies: source.dependencies } : {}),
        ...(source.devDependencies?.length
          ? { devDependencies: source.devDependencies }
          : {}),
        ...(registryDependencies.length ? { registryDependencies } : {}),
        ...(source.cssVars ? { cssVars: source.cssVars } : {}),
        ...(source.css ? { css: source.css } : {}),
        files,
      })
      emitted.add(name)
    }
  }

  // Declare npm packages that shadcn assumes the base project already has.
  const basePackages = new Set(["react", "react-dom"])
  const packageRoot = (spec) =>
    spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0]
  const packageName = (dep) =>
    dep.startsWith("@") ? dep.split("@").slice(0, 2).join("@") : dep.split("@")[0]

  for (const item of items) {
    const imports = new Set()
    for (const file of item.files) {
      const content = await readFile(path.join(ROOT, file.path), "utf8")
      for (const match of content.matchAll(
        /from\s+"([^"]+)"|import\s+"([^"]+)"/g
      )) {
        const spec = match[1] ?? match[2]
        if (spec.startsWith(".") || spec.startsWith("@/")) continue
        const root = packageRoot(spec)
        if (!basePackages.has(root)) imports.add(root)
      }
    }
    const declared = new Set((item.dependencies ?? []).map(packageName))
    const missing = [...imports].filter((dep) => !declared.has(dep)).sort()
    if (missing.length) {
      item.dependencies = [...(item.dependencies ?? []), ...missing]
    }
  }

  const registry = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "pico",
    homepage: "http://localhost:3000",
    items,
  }

  await writeFile(
    path.join(ROOT, "registry.json"),
    JSON.stringify(registry, null, 2) + "\n"
  )
  console.log(`Wrote ${items.length} items to registry.json`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
