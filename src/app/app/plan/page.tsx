import { PlanView } from "@/components/PlanView";
import { RioplatenseArena } from "@/components/RioplatenseArena";

export default function PlanPage() {
  return (
    <div className="space-y-6">
      <RioplatenseArena />
      <PlanView />
    </div>
  );
}
