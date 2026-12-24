import Window from "@/components/Window";
import WorkGrid from "@/components/WorkGrid";

export const metadata = { title: "Work — Mohit Nagarkar" };

export default function WorkPage() {
  return (
    <Window title="Work" footRight={<span>Open a project to view it</span>}>
      <h1 className="page-h1">Work</h1>
      <WorkGrid />
      <div className="rule" />
      <p className="body-copy placeholder">
        Placeholder — more project case studies and details will be added here.
      </p>
    </Window>
  );
}
