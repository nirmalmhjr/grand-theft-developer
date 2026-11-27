import { useSyncExternalStore } from 'react'

// Load order on the home page, so the loader isn't kept waiting on things the first screen doesn't show
// (measured with tools/perf.mjs on a throttled phone: the 600KB of hero art the loader waits on took 2.5 s
// because 1.8MB of card art and both scroll videos were downloading at the same time).
//   hold   -> only the hero art and fonts (the loader waits on these)
//   images -> every other picture on the page (from the moment the intro starts)
//   videos -> the Services video (once the intro has ended)
//   city   -> the Kathmandu video (once the Services video has arrived, or as the visitor nears it)
// Pages without the intro never call holdMedia(), so everything loads at once there.
const STAGES = ['hold', 'images', 'videos', 'city']
let stage = STAGES.length - 1
const subscribers = new Set()

export function holdMedia() {
  stage = 0
}

export function releaseMedia(name) {
  const next = STAGES.indexOf(name)
  if (next <= stage) return
  stage = next
  subscribers.forEach((fn) => fn())
}

const subscribe = (fn) => {
  subscribers.add(fn)
  return () => subscribers.delete(fn)
}

// True once `name` (or a later stage) has been released.
export function useReleased(name) {
  const at = STAGES.indexOf(name)
  return useSyncExternalStore(subscribe, () => stage >= at)
}
