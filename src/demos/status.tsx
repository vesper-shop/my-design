import { Status } from "../components/ui/status";
import { useDemo } from "../lib/i18n";

function Tones() {
  const c = useDemo("status");
  return (
    <div className="stack">
      <Status tone="info">{c.info}</Status>
      <Status tone="success">{c.success}</Status>
      <Status tone="warning">{c.warning}</Status>
      <Status tone="error">{c.error}</Status>
    </div>
  );
}

export default [Tones];
