import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { getPublishedBlogs } from '@/lib/content';

export const metadata = {
  title: 'Event planning journal',
  description: 'Ideas, practical guides and stories from VIP Group about weddings, corporate events and celebrations in Nepal.',
};
export const revalidate = 300;

export default async function BlogPage() {
  const posts = await getPublishedBlogs();
  return (
    <>
      <PageHero title="Event planning journal" intro="Practical ideas and stories for celebrations and programmes across Nepal." />
      <section className="section"><div className="container">
        {posts.length ? <div className="blog-grid">{posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="blog-card">
            {post.cover_image && <img src={post.cover_image} alt="" loading="lazy" />}
            <div className="blog-card-body">
              <h2>{post.title}</h2>
              {post.excerpt && <p>{post.excerpt}</p>}
              <span className="text-link">Read article</span>
            </div>
          </Link>
        ))}</div> : <p className="empty">New articles are coming soon.</p>}
      </div></section>
    </>
  );
}
