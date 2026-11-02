import type { StateCreator, StoreMutatorIdentifier } from 'zustand'

export const reactotronLogger =
  (storeName: string) =>
  <
    T,
    Mps extends [StoreMutatorIdentifier, unknown][] = [],
    Mcs extends [StoreMutatorIdentifier, unknown][] = [],
  >(
    config: StateCreator<T, Mps, Mcs>
  ): StateCreator<T, Mps, Mcs> =>
  (set, get, api) => {
    const wrappedSet: typeof set = (...args: Parameters<typeof set>) => {
      if (__DEV__) {
        const prev = get()
        set(...args)
        const next = get()
        const changedKeys =
          typeof args[0] === 'function' ? 'fn update' : Object.keys(args[0] as object).join(', ')
        require('reactotron-react-native').default.display({
          name: `STORE / ${storeName}`,
          preview: changedKeys,
          value: { prev, next },
        })
      } else {
        set(...args)
      }
    }
    return config(wrappedSet, get, api)
  }