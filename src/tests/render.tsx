import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import type { MemoryRouterProps } from 'react-router-dom'
import { Provider } from 'react-redux'
import { makeStore } from '../redux-store'
import type { AppStore } from '../redux-store'

interface RenderWithProvidersOptions {
  routerProps?: MemoryRouterProps
  store?: AppStore
}

/**
 * 测试专用渲染器：自动包裹 Redux Provider 与 MemoryRouter
 * - store 默认每次新建，测试间互不污染；也可传入自定义 store 预设状态
 * - routerProps 可指定 initialEntries 模拟任意路由入口
 */
export function renderWithProviders(
  ui: ReactElement,
  { routerProps, store: customStore }: RenderWithProvidersOptions = {},
) {
  const usedStore = customStore ?? makeStore()
  return render(
    <Provider store={usedStore}>
      <MemoryRouter {...routerProps}>{ui}</MemoryRouter>
    </Provider>,
  )
}
