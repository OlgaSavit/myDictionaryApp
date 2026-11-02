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
    const wrappedSet = ((partial: Parameters<typeof set>[0], replace?: boolean) => {
      if (__DEV__) {
        const prev = get()
        replace === true ? set(partial, true) : set(partial)
        const next = get()
        const changedKeys =
          typeof partial === 'function' ? 'fn update' : Object.keys(partial as object).join(', ')
        require('reactotron-react-native').default.display({
          name: `STORE / ${storeName}`,
          preview: changedKeys,
          value: { prev, next },
        })
      } else {
        replace === true ? set(partial, true) : set(partial)
      }
    }) as typeof set
    return config(wrappedSet, get, api)
  }