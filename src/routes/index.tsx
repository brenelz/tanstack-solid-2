import { queryOptions, useQuery } from '@tanstack/solid-query'
import { createFileRoute } from '@tanstack/solid-router'
import { createMemo, Loading } from 'solid-js'

const testQuery = queryOptions({
  queryKey: ['test'],
  queryFn: async () => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    return "Hello World"
  }
})

export const Route = createFileRoute('/')({
  component: RouteComponent,
  // ssr: false,
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(testQuery)
  },
});

function RouteComponent() {
  const query = useQuery(() => testQuery)
  return (
    <Loading fallback="Loading...">
      {query.data}
      <button onClick={() => console.log('clicked')}>Click me</button>
    </Loading>
  )
}
