import Window from "@/components/Window";
import { journalEntries } from "@/lib/data";

export const metadata = { title: "Journal — Mohit Nagarkar" };

export default function JournalPage() {
  return (
    <Window title="Journal" footRight={<span>Newest first · placeholder entries</span>}>
      <h1 className="page-h1">Journal</h1>
      <div className="journal-list">
        {journalEntries.map((entry, index) => (
          <article className="journal-row" key={index}>
            <span className="journal-date placeholder">{entry.date}</span>
            <div>
              <h2 className="journal-title placeholder" style={{ margin: 0, fontWeight: 400 }}>
                {entry.title}
              </h2>
              <p className="journal-excerpt placeholder" style={{ margin: "6px 0 0" }}>
                {entry.excerpt}
              </p>
            </div>
            <span className="journal-tag">{entry.tag}</span>
          </article>
        ))}
      </div>
      <p className="body-copy placeholder" style={{ marginTop: 24 }}>
        Placeholder — real notes and articles will be added here once provided.
      </p>
    </Window>
  );
}
