import * as React from "react"

export function useCounter(initial = 0) {
  const [count, setCount] = React.useState(initial)

  return {
    count,
    increment: () => setCount((c) => c + 1),
    decrement: () => setCount((c) => c - 1),
    reset: () => setCount(initial),
  }
}
