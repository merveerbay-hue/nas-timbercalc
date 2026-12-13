import type { ReactNode } from 'react';

/** Re-mounts on every navigation, so each page fades in (opacity only, keeps sticky scenes intact). */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
