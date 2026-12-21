import { useSyncExternalStore } from "react";

const compact = window.matchMedia("(max-width: 1000px)");
function subscribe(onChange) {
  compact.addEventListener("change", onChange);
  return () => compact.removeEventListener("change", onChange);
}

export default function CompactDetails({ label, children }) {
  const narrow = useSyncExternalStore(subscribe, () => compact.matches);
  if (!narrow) return children;
  return (
    <details className="compact-details">
      <summary>{label}</summary>
      {children}
    </details>
  );
}
