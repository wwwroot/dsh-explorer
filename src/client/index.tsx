import React, { Component, type ReactNode, type ErrorInfo, memo } from 'react'
import { ExplorerView } from './ExplorerView.tsx'
import { attachGlobalConversationDropListener } from './utils/drag-drop.ts'
import { setupCaretTracker } from './utils/conversation-draft.ts'
import {
  ExplorerLocaleProvider,
  createTranslator,
  registerExplorerLocale,
  useT,
  useTranslator,
} from './i18n.tsx'

export const inject = [
  'slots',
  'sessions',
  'locale',
]

interface ErrorBoundaryProps {
  children: ReactNode
  title: string
  unknownMessage: string
  reloadLabel: string
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

class ErrorBoundaryImpl extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('[dsh-explorer] Render error:', error, errorInfo)
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: '16px',
            color: 'var(--dsw-alias-label-primary, #ffffff)',
            fontSize: '12px',
            fontFamily: 'var(--dsw-font-code, monospace)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            height: '100%',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ fontWeight: 600, color: 'var(--dsw-alias-danger, #f85149)' }}>
            {this.props.title}
          </div>
          <div
            style={{
              fontSize: '11px',
              opacity: 0.85,
              wordBreak: 'break-word',
              background: 'var(--dsw-alias-bg-hover, rgba(255, 255, 255, 0.05))',
              padding: '8px',
              borderRadius: '4px',
            }}
          >
            {this.state.error?.message || this.props.unknownMessage}
          </div>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              border: '1px solid var(--dsw-alias-hairline, rgba(255, 255, 255, 0.15))',
              background: 'var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08))',
              color: 'var(--dsw-alias-label-primary, #ffffff)',
              cursor: 'pointer',
              alignSelf: 'flex-start',
              fontSize: '12px',
            }}
          >
            {this.props.reloadLabel}
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

const ExplorerErrorBoundary = memo(function ExplorerErrorBoundary({ children }: { children: ReactNode }) {
  const t = useT()
  return (
    <ErrorBoundaryImpl
      title={t('error.title')}
      unknownMessage={t('error.unknown')}
      reloadLabel={t('error.reload')}
    >
      {children}
    </ErrorBoundaryImpl>
  )
})

const ExplorerTabIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M14 4.5V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h6.5L14 4.5zm-1 0H9.5a.5.5 0 0 1-.5-.5V2H3v12h10V4.5z"/>
  </svg>
)

const ExplorerTabTitle = memo(function ExplorerTabTitle(props: { ctx?: any }) {
  const t = useTranslator(props.ctx)
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
      <ExplorerTabIcon />
      <span>{t('tab.title')}</span>
    </span>
  )
})

const ExplorerPaneBody = memo(function ExplorerPaneBody(props: { ctx?: any; sessionId?: string }) {
  return (
    <ExplorerLocaleProvider ctx={props.ctx}>
      <ExplorerErrorBoundary>
        <ExplorerView ctx={props.ctx} sessionId={props.sessionId} />
      </ExplorerErrorBoundary>
    </ExplorerLocaleProvider>
  )
})

const ExplorerHeaderButton = ({ ctx, sessionId }: { ctx: any; sessionId?: string }) => {
  const t = useTranslator(ctx)
  return (
    <button
      type="button"
      title={t('header.toggle')}
      aria-label={t('tab.title')}
      onClick={() => {
        try {
          const sr = ctx.get ? ctx.get('sidebarRight') : ctx.sidebarRight
          if (sessionId && sr?.openTabIn) {
            sr.openTabIn(sessionId, 'explorer')
          } else if (sr?.openTab) {
            sr.openTab('explorer')
          }
        } catch (err) {
          console.warn('[dsh-explorer] failed to open sidebar tab:', err)
        }
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: '3px 6px',
        borderRadius: '6px',
        color: 'var(--dsw-alias-label-secondary, #8b949e)',
        transition: 'color 0.15s, background-color 0.15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = 'var(--dsw-alias-label-primary, #ffffff)'
        e.currentTarget.style.backgroundColor = 'var(--dsw-alias-bg-hover, rgba(255, 255, 255, 0.08))'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = 'var(--dsw-alias-label-secondary, #8b949e)'
        e.currentTarget.style.backgroundColor = 'transparent'
      }}
    >
      <ExplorerTabIcon />
    </button>
  )
}

export function apply(ctx: any): void {
  // 0. Follow the app language: register the plugin dictionaries with the
  //    harness locale service so `bind()` resolves our keys per locale.
  ctx.effect(() => {
    try {
      return registerExplorerLocale(ctx)
    } catch (err) {
      console.warn('[dsh-explorer] failed to register locale:', err)
      return () => {}
    }
  }, 'dsh-explorer: locale')

  // 1. Live composer caret tracker (for precise insertion point)
  ctx.effect(() => {
    try {
      return setupCaretTracker()
    } catch (err) {
      console.warn('[dsh-explorer] failed to setup caret tracker:', err)
      return () => {}
    }
  }, 'dsh-explorer: caret tracker')

  // 2. Global drag & drop listener onto DSH chat conversation
  ctx.effect(() => {
    try {
      return attachGlobalConversationDropListener(ctx)
    } catch (err) {
      console.warn('[dsh-explorer] failed to attach conversation drop listener:', err)
      return () => {}
    }
  }, 'dsh-explorer: conversation drop listener')

  // 2. Direct icon button in conversation session header utilities
  ctx.slots.inject('conversation.session.header.utilities', () =>
    ctx.slots.register(
      {
        name: 'conversation.session.header.utilities',
        id: 'dsh-explorer:header-button',
        order: 15,
        inject: (sessionId: string) => ({ sessionId }),
      },
      (props: { sessionId?: string }) => <ExplorerHeaderButton ctx={ctx} sessionId={props.sessionId} />
    )
  )

  // 3. Register native tab into DSH right sidebar
  ctx.inject(['sidebarRightTabs'], (injected: any) => {
    const tabs = injected.get ? injected.get('sidebarRightTabs') : injected.sidebarRightTabs
    if (!tabs?.register) return

    // Register 'explorer' kind
    const unregisterExplorer = tabs.register({
      id: 'dsh-explorer',
      kind: 'explorer',
      keepMounted: true,
      priority: 'extension',
      title: () => createTranslator(ctx)('tab.title'),
      guide: [
        {
          id: 'dsh-explorer',
          order: 5,
          title: () => createTranslator(ctx)('tab.title'),
          description: () => createTranslator(ctx)('tab.description'),
          icon: ExplorerTabIcon,
        },
      ],
    })

    // Register pane slots for 'dsh-explorer'
    const offBody = ctx.slots.inject('sidebar.right.pane.tab', () =>
      ctx.slots.register(
        {
          name: 'sidebar.right.pane.tab',
          key: 'dsh-explorer',
          inject: (sessionId: string) => ({ ctx, sessionId }),
        },
        ExplorerPaneBody
      )
    )
    const offTitle = ctx.slots.inject('sidebar.right.pane.tab.title', () =>
      ctx.slots.register(
        {
          name: 'sidebar.right.pane.tab.title',
          key: 'dsh-explorer',
          inject: (sessionId: string) => ({ ctx, sessionId }),
        },
        ExplorerTabTitle
      )
    )

    return () => {
      try { offTitle?.() } catch {}
      try { offBody?.() } catch {}
      try { unregisterExplorer?.() } catch {}
    }
  })
}
