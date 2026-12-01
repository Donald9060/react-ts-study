import { useEffect, useMemo, useState } from 'react'
import type { ComponentType } from 'react'
import styles from './App.module.css'
import './assets/styles/demo.css'
import ErrorBoundary from './components/ErrorBoundary'

import HelloReact from './components/HelloReact'
import ImportExport from './components/ImportExport'
import JsxMarkup from './components/JsxMarkup'
import CurlyBraces from './components/CurlyBraces'
import ComponentProps from './components/ComponentProps'
import ConditionalRendering from './components/ConditionalRendering'
import RenderingLists from './components/RenderingLists'
import RespondingEvents from './components/RespondingEvents'
import StateComponent from './components/StateComponent'
import StateUpdate from './components/StateUpdate'
import StateObject from './components/StateObject'
import StateNestedObject from './components/StateNestedObject'
import ImmerObject from './components/ImmerObject'
import StateArray from './components/StateArray'
import ImmerArray from './components/ImmerArray'
import Ref from './components/Ref'
import RefDom from './components/RefDom'
import Context from './components/Context'
import Effect from './components/Effect'
import Reducer from './components/Reducer'
import Memo from './components/Memo'
import Callback from './components/Callback'
import MemoComponent from './components/MemoComponent'
import CSSTransitionComponent from './components/CSSTransitionComponent'
import SwitchTransitionComponent from './components/SwitchTransitionComponent'
import TransitionGroupComponent from './components/TransitionGroupComponent'
import ReactRouter from './components/ReactRouter'
import ReduxComponent from './components/ReduxComponent'
import ZustandComponent from './components/ZustandComponent'
import ActionState from './components/ActionState'
import FormStatus from './components/FormStatus'
import Optimistic from './components/Optimistic'
import Use from './components/Use'
import Transition from './components/Transition'
import DeferredValue from './components/DeferredValue'
import ContextProvider from './components/ContextProvider'
import RefAsProp from './components/RefAsProp'
import DocumentMetadata from './components/DocumentMetadata'
import ResourcePreload from './components/ResourcePreload'
import CustomHook from './components/CustomHook'
import ControlledUncontrolled from './components/ControlledUncontrolled'
import DataFetching from './components/DataFetching'
import UseId from './components/UseId'
import ImperativeHandle from './components/ImperativeHandle'
import LazySuspense from './components/LazySuspense'
import Portal from './components/Portal'
import DebounceThrottle from './components/DebounceThrottle'
import ExternalStore from './components/ExternalStore'
import ClassComponent from './components/ClassComponent'
import HocRenderProps from './components/HocRenderProps'
import LayoutEffect from './components/LayoutEffect'
import Accessibility from './components/Accessibility'
import TestingDemo from './components/TestingDemo'

interface DemoItem {
  key: string
  title: string
  desc: string
  icon: string
  Component: ComponentType
}

interface DemoGroup {
  title: string
  items: DemoItem[]
}

const GROUPS: DemoGroup[] = [
  {
    title: '入门基础',
    items: [
      {
        key: 'hello',
        title: 'Hello React',
        desc: '最简单的 React 组件',
        icon: '👋',
        Component: HelloReact,
      },
      {
        key: 'import',
        title: '导入与导出',
        desc: '默认导出与具名导出',
        icon: '📦',
        Component: ImportExport,
      },
      {
        key: 'jsx',
        title: 'JSX 规则',
        desc: 'JSX 的书写规范',
        icon: '🏷️',
        Component: JsxMarkup,
      },
      {
        key: 'curly',
        title: '大括号语法',
        desc: '在 JSX 中嵌入表达式',
        icon: '➰',
        Component: CurlyBraces,
      },
      {
        key: 'props',
        title: '组件 Props',
        desc: '组件之间的数据传递',
        icon: '🧩',
        Component: ComponentProps,
      },
      {
        key: 'conditional',
        title: '条件渲染',
        desc: '根据条件决定是否渲染',
        icon: '🔀',
        Component: ConditionalRendering,
      },
      {
        key: 'lists',
        title: '列表渲染',
        desc: '使用 map 渲染列表',
        icon: '📋',
        Component: RenderingLists,
      },
      {
        key: 'events',
        title: '事件处理',
        desc: '响应交互事件',
        icon: '🖱️',
        Component: RespondingEvents,
      },
    ],
  },
  {
    title: '状态 State',
    items: [
      {
        key: 'state',
        title: 'useState 基础',
        desc: '为组件添加状态',
        icon: '🔢',
        Component: StateComponent,
      },
      {
        key: 'state-update',
        title: '更新状态',
        desc: '使用函数式更新',
        icon: '🔄',
        Component: StateUpdate,
      },
      {
        key: 'state-object',
        title: '对象状态',
        desc: '用展开运算符更新对象',
        icon: '🗂️',
        Component: StateObject,
      },
      {
        key: 'state-nested',
        title: '嵌套对象状态',
        desc: '更新嵌套对象',
        icon: '🪆',
        Component: StateNestedObject,
      },
      {
        key: 'immer-object',
        title: 'Immer 对象',
        desc: 'useImmer 简化更新',
        icon: '🛠️',
        Component: ImmerObject,
      },
      {
        key: 'state-array',
        title: '数组状态',
        desc: '不可变地更新数组',
        icon: '📚',
        Component: StateArray,
      },
      {
        key: 'immer-array',
        title: 'Immer 数组',
        desc: 'useImmer 处理数组',
        icon: '✅',
        Component: ImmerArray,
      },
    ],
  },
  {
    title: '进阶 Hooks',
    items: [
      {
        key: 'ref',
        title: 'useRef',
        desc: '引用不触发渲染的值',
        icon: '📌',
        Component: Ref,
      },
      {
        key: 'ref-dom',
        title: '操作 DOM',
        desc: 'ref 作为 prop 与聚焦',
        icon: '🔍',
        Component: RefDom,
      },
      {
        key: 'context',
        title: 'useContext',
        desc: '祖孙组件传值',
        icon: '🌐',
        Component: Context,
      },
      {
        key: 'effect',
        title: 'useEffect',
        desc: '处理副作用',
        icon: '⚡',
        Component: Effect,
      },
      {
        key: 'reducer',
        title: 'useReducer',
        desc: '集中式状态逻辑',
        icon: '🎛️',
        Component: Reducer,
      },
    ],
  },
  {
    title: '性能优化',
    items: [
      {
        key: 'memo',
        title: 'useMemo',
        desc: '缓存计算结果',
        icon: '💾',
        Component: Memo,
      },
      {
        key: 'callback',
        title: 'useCallback',
        desc: '缓存函数引用',
        icon: '🔁',
        Component: Callback,
      },
      {
        key: 'memo-component',
        title: 'memo 组件',
        desc: '避免不必要的渲染',
        icon: '🧊',
        Component: MemoComponent,
      },
    ],
  },
  {
    title: '过渡动画',
    items: [
      {
        key: 'css-transition',
        title: 'CSS 过渡',
        desc: '单元素过渡动画',
        icon: '🎬',
        Component: CSSTransitionComponent,
      },
      {
        key: 'switch-transition',
        title: '切换动画',
        desc: '切换状态过渡',
        icon: '🔃',
        Component: SwitchTransitionComponent,
      },
      {
        key: 'transition-group',
        title: '列表增删动画',
        desc: '列表增删动画',
        icon: '🎞️',
        Component: TransitionGroupComponent,
      },
    ],
  },
  {
    title: '路由与状态库',
    items: [
      {
        key: 'router',
        title: 'React Router',
        desc: '路由与嵌套路由',
        icon: '🧭',
        Component: ReactRouter,
      },
      {
        key: 'redux',
        title: 'Redux Toolkit',
        desc: '集中式状态管理库',
        icon: '🔺',
        Component: ReduxComponent,
      },
      {
        key: 'zustand',
        title: 'Zustand',
        desc: '轻量级状态管理',
        icon: '🐻',
        Component: ZustandComponent,
      },
    ],
  },
  {
    title: 'React 19 新特性',
    items: [
      {
        key: 'action-state',
        title: 'Action 表单',
        desc: 'useActionState 与 Actions',
        icon: '🎯',
        Component: ActionState,
      },
      {
        key: 'form-status',
        title: '表单状态',
        desc: 'useFormStatus',
        icon: '📨',
        Component: FormStatus,
      },
      {
        key: 'optimistic',
        title: '乐观更新',
        desc: 'useOptimistic',
        icon: '⚡️',
        Component: Optimistic,
      },
      {
        key: 'use',
        title: 'use() Hook',
        desc: '读取 Promise 与 Context',
        icon: '🪝',
        Component: Use,
      },
      {
        key: 'transition',
        title: '过渡',
        desc: 'useTransition',
        icon: '⏱️',
        Component: Transition,
      },
      {
        key: 'deferred',
        title: '延迟值',
        desc: 'useDeferredValue',
        icon: '🐌',
        Component: DeferredValue,
      },
      {
        key: 'context-provider',
        title: 'Context Provider',
        desc: '简化的 Provider 写法',
        icon: '🌐',
        Component: ContextProvider,
      },
      {
        key: 'ref-as-prop',
        title: 'ref 作为 prop',
        desc: '无需 forwardRef',
        icon: '📎',
        Component: RefAsProp,
      },
      {
        key: 'doc-meta',
        title: '文档元信息',
        desc: 'title / meta 提升',
        icon: '📄',
        Component: DocumentMetadata,
      },
      {
        key: 'preload',
        title: '资源预加载',
        desc: 'preload / preconnect',
        icon: '🚀',
        Component: ResourcePreload,
      },
    ],
  },
  {
    title: '常见模式',
    items: [
      {
        key: 'custom-hook',
        title: '自定义 Hook',
        desc: '逻辑复用',
        icon: '🧰',
        Component: CustomHook,
      },
      {
        key: 'controlled',
        title: '受控与非受控',
        desc: '表单的两种模式',
        icon: '🎛️',
        Component: ControlledUncontrolled,
      },
      {
        key: 'data-fetching',
        title: '数据获取',
        desc: 'loading / error / data',
        icon: '📡',
        Component: DataFetching,
      },
      {
        key: 'use-id',
        title: 'useId',
        desc: '生成唯一 id',
        icon: '🆔',
        Component: UseId,
      },
      {
        key: 'imperative-handle',
        title: 'useImperativeHandle',
        desc: '暴露命令式 API',
        icon: '🎮',
        Component: ImperativeHandle,
      },
      {
        key: 'lazy',
        title: '懒加载 Suspense',
        desc: '代码分割',
        icon: '💤',
        Component: LazySuspense,
      },
      {
        key: 'portal',
        title: 'Portal 弹窗',
        desc: 'createPortal',
        icon: '🪟',
        Component: Portal,
      },
      {
        key: 'debounce',
        title: '防抖与节流',
        desc: '控制高频事件',
        icon: '⏳',
        Component: DebounceThrottle,
      },
      {
        key: 'external-store',
        title: '外部 Store 订阅',
        desc: 'useSyncExternalStore',
        icon: '🔗',
        Component: ExternalStore,
      },
      {
        key: 'class-component',
        title: '类组件生命周期',
        desc: '维护老代码必备',
        icon: '🕰️',
        Component: ClassComponent,
      },
      {
        key: 'hoc',
        title: 'HOC 与 render props',
        desc: '经典逻辑复用',
        icon: '🧬',
        Component: HocRenderProps,
      },
      {
        key: 'layout-effect',
        title: 'useLayoutEffect',
        desc: '绘制前同步布局',
        icon: '📐',
        Component: LayoutEffect,
      },
      {
        key: 'a11y',
        title: '可访问性 a11y',
        desc: 'aria 与键盘支持',
        icon: '♿',
        Component: Accessibility,
      },
      {
        key: 'testing',
        title: '单元测试',
        desc: 'Testing Library',
        icon: '🧪',
        Component: TestingDemo,
      },
    ],
  },
]

const ALL_ITEMS = GROUPS.flatMap((group) => group.items)

const DESKTOP_QUERY = '(min-width: 769px)'

// 订阅系统断点变化（而非只在挂载时读一次），窗口跨过 768px 时自动更新
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window === 'undefined' || window.matchMedia(DESKTOP_QUERY).matches,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY)
    const handleChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  return isDesktop
}

function App() {
  const [activeKey, setActiveKey] = useState(ALL_ITEMS[0].key)
  const [query, setQuery] = useState('')
  const isDesktop = useIsDesktop()
  const [sidebarOpen, setSidebarOpen] = useState(isDesktop)
  const [prevIsDesktop, setPrevIsDesktop] = useState(isDesktop)

  // 「渲染阶段调整 state」官方模式（类组件 getDerivedStateFromProps 的 Hook 版）
  // 断点切换（拉伸窗口、旋转屏幕）时侧边栏开合立即跟随 props 变化
  // 不需要等一次额外渲染；React 会在本次渲染完成后丢弃旧 state 重跑
  if (prevIsDesktop !== isDesktop) {
    setPrevIsDesktop(isDesktop)
    setSidebarOpen(isDesktop)
  }

  // 移动端侧边栏打开时支持 Esc 关闭；桌面端常开，无需监听
  useEffect(() => {
    if (!sidebarOpen || isDesktop) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSidebarOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [sidebarOpen, isDesktop])

  const active = ALL_ITEMS.find((item) => item.key === activeKey) ?? ALL_ITEMS[0]
  const activeGroup =
    GROUPS.find((group) => group.items.some((item) => item.key === active.key))?.title ?? ''

  // 搜索过滤：标题或描述命中关键词即保留，整组无命中时整组隐藏
  const keyword = query.trim().toLowerCase()
  const filteredGroups = useMemo(() => {
    if (!keyword) return GROUPS
    return GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.title.toLowerCase().includes(keyword) || item.desc.toLowerCase().includes(keyword),
      ),
    })).filter((group) => group.items.length > 0)
  }, [keyword])

  // 移动端选中示例后自动收起侧边栏（腾出内容区），桌面端保持常开
  const selectItem = (key: string) => {
    setActiveKey(key)
    if (!isDesktop) setSidebarOpen(false)
  }

  const ActiveComponent = active.Component

  return (
    <div className={styles.app}>
      {sidebarOpen && (
        <div
          className={styles.backdrop}
          role="presentation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`${styles.sidebar} ${sidebarOpen ? '' : styles.collapsed}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>⚛️</div>
          <div>
            <div className={styles.brandTitle}>React 学习手册</div>
            <div className={styles.brandSubtitle}>交互式示例合集</div>
          </div>
        </div>

        <div className={styles.search}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            className={styles.searchInput}
            type="search"
            aria-label="搜索示例"
            placeholder="搜索示例…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <nav className={styles.nav}>
          {filteredGroups.length === 0 && <div className={styles.empty}>没有匹配的示例</div>}
          {filteredGroups.map((group) => (
            <div className={styles.group} key={group.title}>
              <div className={styles.groupTitle}>{group.title}</div>
              {group.items.map((item) => (
                <button
                  key={item.key}
                  className={`${styles.item} ${item.key === activeKey ? styles.itemActive : ''}`}
                  onClick={() => selectItem(item.key)}
                >
                  <span className={styles.itemIcon}>{item.icon}</span>
                  <span className={styles.itemTitle}>{item.title}</span>
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className={styles.footer}>React 19 · Vite · 共 {ALL_ITEMS.length} 个示例</div>
      </aside>

      <main className={styles.main}>
        <header className={styles.topbar}>
          <button
            className={styles.toggle}
            onClick={() => setSidebarOpen((open) => !open)}
            aria-label="切换菜单"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div className={styles.titles}>
            <div className={styles.crumb}>{activeGroup}</div>
            <div className={styles.heading}>{active.title}</div>
            <div className={styles.desc}>{active.desc}</div>
          </div>
          <span className={styles.badge}>React 19</span>
        </header>

        <div className={styles.content}>
          <div className={`${styles.card} demo-scope`}>
            <ErrorBoundary key={active.key}>
              <ActiveComponent />
            </ErrorBoundary>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
