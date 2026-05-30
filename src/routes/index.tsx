import { createFileRoute } from '@tanstack/solid-router'
import { createMemo, Loading } from 'solid-js'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  const asyncValue = createMemo(async () => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    return "Hello World"
  })
  return (
    <Loading fallback="Loading...">
      {asyncValue()}
      <button onClick={() => console.log('clicked')}>Click me</button>
    </Loading>
  )
}
