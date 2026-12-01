import { useProgress } from "../ProgressContext";

export default function Toast() {
  const { toast } = useProgress();
  if (!toast) return null;
  return <div className="toast">{toast}</div>;
}
