import { Component } from 'react'

interface TimerState {
  seconds: number
}

class Timer extends Component<Record<string, never>, TimerState> {
  private timer?: ReturnType<typeof setInterval>

  constructor(props: Record<string, never>) {
    super(props)
    this.state = { seconds: 0 }
    console.info('1️⃣ constructor')
  }

  componentDidMount() {
    console.info('3️⃣ componentDidMount：开启定时器')
    this.timer = setInterval(() => {
      // 函数式 setState：基于最新 state 累加，避免高频定时器下读到过期值
      this.setState((s) => ({ seconds: s.seconds + 1 }))
    }, 1000)
  }

  componentDidUpdate() {}

  componentWillUnmount() {
    console.info('🧹 componentWillUnmount：清理定时器')
    clearInterval(this.timer)
  }

  render() {
    console.info('2️⃣ render')
    return <p>已运行：{this.state.seconds} 秒</p>
  }
}

interface ClassComponentState {
  show: boolean
}

export default class ClassComponent extends Component<Record<string, never>, ClassComponentState> {
  override state: ClassComponentState = { show: true }

  render() {
    return (
      <div>
        <h2>类组件生命周期</h2>
        <p>挂载 → 更新 → 卸载，对应 DidMount / DidUpdate / WillUnmount。</p>
        <p style={{ color: '#94a3b8' }}>打开控制台可看到带序号的生命周期日志。</p>

        <button onClick={() => this.setState((s) => ({ show: !s.show }))}>
          {this.state.show ? '卸载 Timer' : '挂载 Timer'}
        </button>

        {this.state.show && <Timer />}
      </div>
    )
  }
}
