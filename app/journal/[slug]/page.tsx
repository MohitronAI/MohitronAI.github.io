import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Window from "@/components/Window";
import { journalArticles } from "@/lib/journal-data";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return journalArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = journalArticles.find((item) => item.slug === slug);
  return { title: article ? `${article.title} — Journal` : "Journal — Mohit Nagarkar" };
}

export default async function JournalArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = journalArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <Window
      title={article.title}
      parentLabel="Journal"
      footLeft={
        <Link href="/journal/" className="ghost-btn journal-back-link" style={{ padding: "2px 9px", fontSize: 15 }}>
          &lt; Back to Journal
        </Link>
      }
      footRight={<span>{article.publication}</span>}
    >
      <article className="journal-article">
        <header className="journal-article-header">
          {article.category && <p className="journal-article-category">{article.category}</p>}
          <h1 className="journal-article-title">{article.title}</h1>
          {article.subtitle && <p className="journal-article-subtitle">{article.subtitle}</p>}
          <p className="journal-article-publication">
            Published in {article.publication} · College Magazine
          </p>
          <ul className="journal-article-topics" aria-label="Article topics">
            {article.topics.map((topic) => <li className="journal-topic" key={topic}>{topic}</li>)}
          </ul>
          <div className="journal-article-actions">
            {article.downloadPath ? (
              <a className="ghost-btn" href={article.downloadPath} download={article.downloadFilename}>
                Download PDF
              </a>
            ) : null}
          </div>
        </header>
        <div className="journal-article-body">
          {article.blocks.map((block, index) => {
            if (block.type === "heading") return <h2 key={`${block.text}-${index}`}>{block.text}</h2>;
            if (block.type === "image") {
              return (
                <figure key={`${block.src}-${index}`}>
                  <img className="journal-article-image" src={block.src} alt={block.alt} loading="lazy" />
                </figure>
              );
            }
            return (
              <p key={index}>
                {block.segments
                  ? block.segments.map((segment, segmentIndex) => segment.emphasis
                    ? <strong key={segmentIndex}>{segment.text}</strong>
                    : <span key={segmentIndex}>{segment.text}</span>)
                  : block.text}
              </p>
            );
          })}
        </div>
      </article>
    </Window>
  );
}
