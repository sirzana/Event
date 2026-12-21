import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBlogBySlug, getPublishedBlogs } from '@/lib/content';

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const post = await getBlogBySlug(params.slug);
  if (!post) return { title: 'Article not found' };
  const base = process.env.SITE_URL || 'http://localhost:3000';
  const url = `${base}/blog/${post.slug}`;
  const description = post.seo_description || post.excerpt || post.title;
  return {
    title: post.seo_title || post.title,
    description,
    alternates: { canonical: url },
    openGraph: { title: post.seo_title || post.title, description, url, type: 'article', images: post.cover_image ? [post.cover_image] : [] },
    twitter: { card: 'summary_large_image', title: post.seo_title || post.title, description, images: post.cover_image ? [post.cover_image] : [] },
  };
}

export default async function BlogDetailPage({ params }) {
  const post = await getBlogBySlug(params.slug);
  if (!post) notFound();
  const base = process.env.SITE_URL || 'http://localhost:3000';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seo_description || post.excerpt || post.title,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    image: post.cover_image ? [post.cover_image] : undefined,
    mainEntityOfPage: `${base}/blog/${post.slug}`,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <section className="page-hero"><div className="container">
        <p className="back"><Link href="/blog">Back to journal</Link></p>
        <h1>{post.title}</h1>
        {post.excerpt && <p className="page-hero-intro">{post.excerpt}</p>}
      </div></section>
      {post.cover_image && <img className="article-cover" src={post.cover_image} alt={post.title} />}
      <article className="section"><div className="container prose article-content" dangerouslySetInnerHTML={{ __html: post.content }} /></article>
    </>
  );
}
