import type { StateCreator, StoreMutatorIdentifier } from 'zustand';
import { logStoreChange } from '@/config/reactotron';

export const reactotronLogger =
  (storeName: string) =>
  <
    T,
    Mps extends [StoreMutatorIdentifier, unknown][] = [],
    Mcs extends [StoreMutatorIdentifier, unknown][] = [],
  >(
    config: StateCreator<T, Mps, Mcs>,
  ): StateCreator<T, Mps, Mcs> =>
  (set, get, api) => {
    const wrappedSet = ((partial: Parameters<typeof set>[0], replace?: boolean) => {
      const prev = __DEV__ ? get() : null;
      if (replace === true) {
        set(partial, true);
      } else {
        set(partial);
      }
      if (__DEV__) {
        const next = get();
        const changedKeys =
          typeof partial === 'function' ? 'fn update' : Object.keys(partial as object).join(', ');
        logStoreChange(storeName, prev, next, changedKeys);
      }
    }) as typeof set;
    return config(wrappedSet, get, api);
  };
