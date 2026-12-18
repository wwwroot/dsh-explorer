/**
 * Localization for the explorer UI.
 *
 * The dictionaries live here (English is the canonical key set) and are pushed
 * into the harness locale service via `ctx.locale.register(...)`, so the plugin
 * follows the language picked in the DSH app settings instead of inventing its
 * own preference. When the service is unavailable the module falls back to a
 * local resolver driven by the browser language (`navigator.language`).
 *
 * @module dsh-explorer/i18n
 */
import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

/** Namespace registered with the harness locale service. */
export const LOCALE_NAMESPACE = 'dsh-explorer'

/** English dictionary (the canonical key set). */
export const en = {
  'tab.title': 'Explorer',
  'tab.description':
    'Native workspace file explorer for DeepSeek Harness: chat referencing, editor tabs, git badges and fluid motion',
  'header.toggle': 'Explorer (File Tree)',
  'header.search': 'Search files and folders',
  'header.newFile': 'New File',
  'header.newFolder': 'New Folder',
  'header.refresh': 'Refresh',
  'header.expandAll': 'Expand All',
  'header.collapseAll': 'Collapse All',
  'header.options': 'Explorer display preferences',
  'header.rootFallback': 'EXPLORER',

  'search.placeholder': 'Search files and folders by name...',
  'search.searching': 'Searching workspace...',
  'search.matches': '{count} matches found',
  'search.clear': 'Clear search (Esc)',

  'menu.openTab': 'Open in New Tab',
  'menu.openTabHint': 'Double-Click',
  'menu.insertMention': 'Insert Mention to Chat',
  'menu.insertCode': 'Insert Code to Chat',
  'menu.insertCodeHint': 'Alt+Drop',
  'menu.reveal': 'Reveal in File Explorer',
  'menu.newFile': 'New File...',
  'menu.newFolder': 'New Folder...',
  'menu.search': 'Search Files...',
  'menu.expandAll': 'Expand All',
  'menu.collapseAll': 'Collapse All',
  'menu.refresh': 'Refresh',
  'menu.options': 'Display Preferences...',
  'menu.rename': 'Rename...',
  'menu.delete': 'Delete',

  'options.title': 'EXPLORER OPTIONS',
  'options.reset': 'Reset to defaults',
  'options.close': 'Close',
  'options.scaleDensity': 'Scale & Density',
  'options.density.compact': 'Compact',
  'options.density.normal': 'Normal',
  'options.density.relaxed': 'Relaxed',
  'options.zoom': 'Zoom Scale',
  'options.zoomHint': 'Resize tree text and icons',
  'options.zoomReset': 'Reset scale to 100%',
  'options.motion': 'Motion & Transitions',
  'options.motionSmooth': 'Smooth Animations',
  'options.motionSmoothHint': 'Fluid folder collapse & icon turns',
  'options.workspace': 'Workspace View',
  'options.hidden': 'Show Hidden Files',
  'options.hiddenHint': 'Include dotfiles and config directories',
  'options.git': 'Git Status Indicators',
  'options.gitHint': 'Highlight modified & untracked files',
  'options.compact': 'Compact Folders',
  'options.compactHint': 'Chain single-child directory paths',
  'options.interaction': 'Interaction',
  'options.clickBehavior': 'File Click Behavior',
  'options.clickBehaviorHint': 'Direct action when clicking a file',
  'options.clickSelect': 'Select / Focus',
  'options.clickMention': 'Insert @Mention',

  'delete.title.file': 'Delete File',
  'delete.title.dir': 'Delete Folder',
  'delete.confirm.file': 'Are you sure you want to permanently delete this file?',
  'delete.confirm.dir': 'Are you sure you want to permanently delete this directory?',
  'delete.warning':
    'Warning: All nested files and subdirectories inside this folder will be permanently removed.',
  'delete.failed': 'Failed to delete',
  'delete.deleting': 'Deleting...',
  'delete.cancel': 'Cancel',
  'delete.confirm': 'Delete',

  'view.emptyFolder': 'Empty folder',
  'view.empty': 'Empty directory',
  'view.hiddenOnly': 'Only hidden files present (enable in options)',
  'view.noMatches': 'No files matching "{query}"',
  'view.error': 'Error: {message}',
  'view.searching': 'Searching workspace files...',
  'view.failedConnect': 'Failed to connect to file service',
  'view.failedLoad': 'Failed to load directory',
  'view.revealFailed': 'Could not reveal this path',

  'input.folderName': 'Folder name...',
  'input.fileName': 'File name...',

  'row.mention': 'Mention in Chat (@)',
  'row.copyRelative': 'Copy Relative Path',
  'row.rename': 'Rename (F2)',

  'drag.mention': 'Drop at cursor to mention',
  'drag.snippet': 'Hold <b>Alt</b> or <b>Shift</b> to embed code snippet',

  'error.title': 'Explorer encountered an error',
  'error.unknown': 'Unknown render exception',
  'error.reload': 'Reload Explorer',
} as const

/** Dictionary key union. */
export type MessageKey = keyof typeof en

/** Mandarin dictionary, complete against the English key set. */
export const zh: Record<MessageKey, string> = {
  'tab.title': '资源管理器',
  'tab.description': '面向 DeepSeek Harness 的原生工作区文件浏览器：对话引用、编辑器标签页、Git 状态标记与流畅动效',
  'header.toggle': '资源管理器（文件树）',
  'header.search': '搜索文件和文件夹',
  'header.newFile': '新建文件',
  'header.newFolder': '新建文件夹',
  'header.refresh': '刷新',
  'header.expandAll': '全部展开',
  'header.collapseAll': '全部折叠',
  'header.options': '资源管理器显示设置',
  'header.rootFallback': '资源管理器',

  'search.placeholder': '按名称搜索文件和文件夹…',
  'search.searching': '正在搜索工作区…',
  'search.matches': '找到 {count} 个匹配项',
  'search.clear': '清除搜索（Esc）',

  'menu.openTab': '在新标签页中打开',
  'menu.openTabHint': '双击',
  'menu.insertMention': '插入对话引用',
  'menu.insertCode': '插入代码到对话',
  'menu.insertCodeHint': 'Alt+拖放',
  'menu.reveal': '在文件资源管理器中显示',
  'menu.newFile': '新建文件…',
  'menu.newFolder': '新建文件夹…',
  'menu.search': '搜索文件…',
  'menu.expandAll': '全部展开',
  'menu.collapseAll': '全部折叠',
  'menu.refresh': '刷新',
  'menu.options': '显示设置…',
  'menu.rename': '重命名…',
  'menu.delete': '删除',

  'options.title': '资源管理器选项',
  'options.reset': '恢复默认设置',
  'options.close': '关闭',
  'options.scaleDensity': '缩放与密度',
  'options.density.compact': '紧凑',
  'options.density.normal': '标准',
  'options.density.relaxed': '宽松',
  'options.zoom': '缩放比例',
  'options.zoomHint': '调整文件树文字与图标大小',
  'options.zoomReset': '恢复 100% 缩放',
  'options.motion': '动效与过渡',
  'options.motionSmooth': '平滑动画',
  'options.motionSmoothHint': '流畅的文件夹展开与图标旋转',
  'options.workspace': '工作区视图',
  'options.hidden': '显示隐藏文件',
  'options.hiddenHint': '包含点文件与配置目录',
  'options.git': 'Git 状态标记',
  'options.gitHint': '高亮已修改与未跟踪的文件',
  'options.compact': '折叠单层文件夹',
  'options.compactHint': '将只有一个子目录的路径串联显示',
  'options.interaction': '交互',
  'options.clickBehavior': '文件单击行为',
  'options.clickBehaviorHint': '单击文件时执行的操作',
  'options.clickSelect': '选中 / 聚焦',
  'options.clickMention': '插入 @引用',

  'delete.title.file': '删除文件',
  'delete.title.dir': '删除文件夹',
  'delete.confirm.file': '确定要永久删除此文件吗？',
  'delete.confirm.dir': '确定要永久删除此文件夹吗？',
  'delete.warning': '警告：该文件夹内的所有文件与子文件夹都将被永久删除。',
  'delete.failed': '删除失败',
  'delete.deleting': '正在删除…',
  'delete.cancel': '取消',
  'delete.confirm': '删除',

  'view.emptyFolder': '空文件夹',
  'view.empty': '空目录',
  'view.hiddenOnly': '仅有隐藏文件（可在选项中开启显示）',
  'view.noMatches': '没有匹配“{query}”的文件',
  'view.error': '错误：{message}',
  'view.searching': '正在搜索工作区文件…',
  'view.failedConnect': '无法连接到文件服务',
  'view.failedLoad': '无法加载目录',
  'view.revealFailed': '无法定位该路径',

  'input.folderName': '文件夹名称…',
  'input.fileName': '文件名称…',

  'row.mention': '在对话中引用 (@)',
  'row.copyRelative': '复制相对路径',
  'row.rename': '重命名 (F2)',

  'drag.mention': '拖到光标处以引用',
  'drag.snippet': '按住 <b>Alt</b> 或 <b>Shift</b> 可嵌入代码片段',

  'error.title': '资源管理器发生错误',
  'error.unknown': '未知的渲染异常',
  'error.reload': '重新加载资源管理器',
}

/** Every language this plugin ships a dictionary for. */
const DICTIONARIES: Record<string, Record<string, string>> = { en, zh }

/** Translator signature shared by the harness binding and the local fallback. */
export type Translate = (key: MessageKey | string, params?: Record<string, string | number>) => string

/** Minimal structural view of the harness locale service. */
interface LocaleService {
  register?: (ns: string, dicts: Record<string, Record<string, string>>) => unknown
  bind?: (ns: string) => unknown
  subscribe?: (cb: () => void) => unknown
  getLocale?: () => unknown
  getSnapshot?: () => unknown
}

function localeServiceOf(ctx: any): LocaleService | null {
  if (!ctx) return null
  try {
    const direct = ctx.locale
    if (direct && typeof direct === 'object') return direct as LocaleService
  } catch {}
  try {
    const viaGet = typeof ctx.get === 'function' ? ctx.get('locale') : null
    if (viaGet && typeof viaGet === 'object') return viaGet as LocaleService
  } catch {}
  return null
}

function snapshotLocaleId(service: LocaleService | null): string | null {
  if (!service) return null
  try {
    const snapshot = service.getLocale?.() ?? service.getSnapshot?.()
    if (typeof snapshot === 'string' && snapshot) return snapshot
    if (snapshot && typeof snapshot === 'object') {
      const record = snapshot as Record<string, unknown>
      for (const field of ['locale', 'id', 'current', 'language', 'lang']) {
        const value = record[field]
        if (typeof value === 'string' && value) return value
      }
    }
  } catch {}
  return null
}

/**
 * The locale id the plugin should render in: the harness preference first, the
 * document/browser language as a fallback, English as the neutral default.
 */
export function detectLocaleId(ctx?: unknown): string {
  const fromService = snapshotLocaleId(localeServiceOf(ctx))
  if (fromService) return fromService
  try {
    const docLang = document?.documentElement?.lang
    if (docLang) return docLang
  } catch {}
  try {
    const navLang = navigator.language
    if (navLang) return navLang
  } catch {}
  return 'en'
}

/** Pick the shipped dictionary for a BCP 47 style id (`zh-CN` → `zh`). */
export function dictionaryFor(localeId: string): Record<string, string> {
  const normalised = String(localeId ?? '').toLowerCase()
  if (!normalised) return en
  const primary = normalised.split(/[-_]/)[0] ?? ''
  return DICTIONARIES[primary] ?? en
}

function interpolate(text: string, params?: Record<string, string | number>): string {
  if (!params) return text
  let out = text
  for (const [name, value] of Object.entries(params)) {
    const replacement = String(value)
    out = out.split(`{${name}}`).join(replacement)
    out = out.split(`{{${name}}}`).join(replacement)
  }
  return out
}

/**
 * Build a translator for `ctx`: the harness binding when available (it already
 * picks the active language), otherwise the local dictionary lookup.
 */
export function createTranslator(ctx?: unknown): Translate {
  const service = localeServiceOf(ctx)
  if (service?.bind) {
    try {
      const bound = service.bind(LOCALE_NAMESPACE)
      if (typeof bound === 'function') {
        return (key: MessageKey | string, params?: Record<string, string | number>) => {
          let text = ''
          try {
            text = String((bound as (k: string, p?: unknown) => unknown)(key as string, params) ?? '')
          } catch {}
          if (!text || text === key) {
            text = dictionaryFor(detectLocaleId(ctx))[key as string] ?? en[key as MessageKey] ?? String(key)
          }
          return interpolate(text, params)
        }
      }
    } catch {}
  }
  return (key: MessageKey | string, params?: Record<string, string | number>) => {
    const dict = dictionaryFor(detectLocaleId(ctx))
    const text = dict[key as string] ?? en[key as MessageKey] ?? String(key)
    return interpolate(text, params)
  }
}

/**
 * Register the plugin dictionaries with the harness locale service so the
 * language follows the app setting. Returns a disposer (no-op when the service
 * is missing).
 */
export function registerExplorerLocale(ctx: any): () => void {
  const service = localeServiceOf(ctx)
  if (!service?.register) return () => {}
  try {
    const dispose = service.register(LOCALE_NAMESPACE, DICTIONARIES)
    return typeof dispose === 'function' ? (dispose as () => void) : () => {}
  } catch (err) {
    console.warn('[dsh-explorer] locale registration failed:', err)
    return () => {}
  }
}

/**
 * Translator hook that re-renders when the app language changes. Works with a
 * `ctx` (slot components outside the provider) — components inside the
 * provider should use {@link useT}.
 */
export function useTranslator(ctx?: unknown): Translate {
  const [version, bump] = useReducer((count: number) => count + 1, 0)
  useEffect(() => {
    const service = localeServiceOf(ctx)
    if (!service?.subscribe) return
    let dispose: unknown
    try {
      dispose = service.subscribe(() => bump())
    } catch {
      return
    }
    return () => {
      try {
        if (typeof dispose === 'function') (dispose as () => void)()
      } catch {}
    }
  }, [ctx])
  // `version` is the re-render trigger for a language switch.
  return useMemo(() => createTranslator(ctx), [ctx, version])
}

const fallbackTranslate: Translate = (key, params) =>
  interpolate(en[key as MessageKey] ?? String(key), params)

const LocaleContext = createContext<Translate>(fallbackTranslate)

/** Provide a translator to the explorer subtree. */
export const ExplorerLocaleProvider: React.FC<{ ctx?: unknown; children?: React.ReactNode }> = ({
  ctx,
  children,
}) => {
  const t = useTranslator(ctx)
  return <LocaleContext.Provider value={t}>{children}</LocaleContext.Provider>
}

/** Read the translator from the nearest {@link ExplorerLocaleProvider}. */
export function useT(): Translate {
  return useContext(LocaleContext)
}
