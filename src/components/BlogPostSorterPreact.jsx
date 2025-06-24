import { useState } from 'preact/hooks';

export default function BlogPostSorterPreact({ posts }) {
  const [sortOrder, setSortOrder] = useState('newest');
  const [selectedTag, setSelectedTag] = useState('all');

  const allTags = Array.from(
    new Set(posts.flatMap(post => post.data.tags || []))
  );

  const filteredPosts = selectedTag === 'all'
    ? posts
    : posts.filter(post => (post.data.tags || []).includes(selectedTag));

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    const dateA = new Date(a.data.pubDate);
    const dateB = new Date(b.data.pubDate);
    return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
  });

  return (
    <div>
      <label>
        Sort by:{' '}
        <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </label>
      <label style={{ marginLeft: '1em' }}>
        Filter by tag:{' '}
        <select value={selectedTag} onChange={e => setSelectedTag(e.target.value)}>
          <option value="all">All</option>
          {allTags.map(tag => (
            <option value={tag} key={tag}>{tag}</option>
          ))}
        </select>
      </label>
   
  <ul>
  {sortedPosts.map(post => (
    <li key={post.id}>
      <div className="post-card">
        <a href={`/posts/${post.id}/`}>{post.data.title}</a>
        <p>by {post.data.author}</p>
        <p>on {new Date(post.data.pubDate).toLocaleDateString()}</p>
      </div>
    </li>
  ))}
</ul>
      </div>

  );
}