import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// false during SSR and hydration, true once running on the client.
export function useIsMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
