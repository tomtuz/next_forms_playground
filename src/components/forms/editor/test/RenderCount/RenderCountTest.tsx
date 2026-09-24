'use client'

import { useHonestRenderCount } from '@/hooks/useHonestRedrawCount'
import { useRenderCountFull } from '@/hooks/useRedrawCountFull'
import { useCallback, useState } from 'react'

export function RenderCountTestComponent() {
  const { RenderCountVisualizer, updateVisualizer } = useRenderCountFull(
    'TestComponent',
    true
  )

  const { RenderCountVisualizer: RCV, updateVisualizer: UV } =
    useHonestRenderCount('TestComponent2', true)

  const [count1, setCount1] = useState(0)
  const [count2, setCount2] = useState(0)
  const [text, setText] = useState('')

  const incrementCount1 = useCallback(() => {
    setCount1((prev) => prev + 1)
    updateVisualizer()
    UV()
  }, [updateVisualizer, UV])

  const incrementCount2 = useCallback(() => {
    setCount2((prev) => prev + 1)
    updateVisualizer()
    UV()
  }, [updateVisualizer, UV])

  const updateText = useCallback(() => {
    setText(Date.now().toString())
    updateVisualizer()
    UV()
  }, [updateVisualizer, UV])

  const updateAll = useCallback(() => {
    setCount1((prev) => prev + 1)
    setCount2((prev) => prev + 1)
    setText(Date.now().toString())
    updateVisualizer()
    UV()
  }, [updateVisualizer, UV])

  return (
    <div className="rounded-md border border-gray-300 p-4">
      <h2 className="mb-4 text-xl font-bold">Render Count Test Component</h2>
      <div className="mb-4">
        {/* <RenderCountVisualizer /> */}
        <RCV />
      </div>
      <div className="space-y-2">
        <p>Count 1: {count1}</p>
        <p>Count 2: {count2}</p>
        <p>Text: {text}</p>
      </div>
      <div className="mt-4 space-x-2">
        <button
          type="button"
          onClick={incrementCount1}
          className="rounded bg-blue-500 px-4 py-2 text-white"
        >
          Increment Count 1
        </button>
        <button
          type="button"
          onClick={incrementCount2}
          className="rounded bg-green-500 px-4 py-2 text-white"
        >
          Increment Count 2
        </button>
        <button
          type="button"
          onClick={updateText}
          className="rounded bg-yellow-500 px-4 py-2 text-white"
        >
          Update Text
        </button>
        <button
          type="button"
          onClick={updateAll}
          className="rounded bg-red-500 px-4 py-2 text-white"
        >
          Update All
        </button>
      </div>
    </div>
  )
}
