import { Component, type ErrorInfo, type ReactNode } from 'react'

interface WidgetErrorBoundaryProps {
  children: ReactNode
  title: string
}

interface WidgetErrorBoundaryState {
  hasError: boolean
}

export class WidgetErrorBoundary extends Component<
  WidgetErrorBoundaryProps,
  WidgetErrorBoundaryState
> {
  state: WidgetErrorBoundaryState = {
    hasError: false,
  }

  static getDerivedStateFromError(): WidgetErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`Widget failed: ${this.props.title}`, error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="widget-shell widget-error" role="alert">
          <h2>{this.props.title}</h2>
          <p>This widget could not be rendered.</p>
        </section>
      )
    }

    return this.props.children
  }
}
