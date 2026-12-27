import Link from "next/link";
import { journalArticles } from "@/lib/journal-data";
import Window from "@/components/Window";

export const metadata = { title: "Journal — Mohit Nagarkar" };

export default function JournalPage() {
  return (
    <Window title="Journal" footRight={<span>2 published articles</span>}>
      <section className="journal-gallery" aria-labelledby="journal-heading">
        <h1 className="page-h1" id="journal-heading">Journal</h1>
        <ul className="journal-list">
          {journalArticles.map((article) => (
            <li className="journal-entry" key={article.slug}>
              <h2 className="journal-entry-title">
                <Link href={`/journal/${article.slug}/`}>{article.title}</Link>
              </h2>
              <div className="journal-entry-meta">
                <span className="journal-entry-publication">
                  Published in {article.publication} · College Magazine
                </span>
                <Link className="journal-entry-read" href={`/journal/${article.slug}/`}>
                  Read Article →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </Window>
  );
}
