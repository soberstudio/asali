import { useState } from 'preact/hooks';

export default function BlogPostSorterPreact({ posts }) {
  const [sortOrder, setSortOrder] = useState('newest');
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Collect all unique tags and categories
  const allTags = Array.from(
    new Set(posts.flatMap(post => post.data.tags || []))
  );
  const allCategories = Array.from(
    new Set(posts.flatMap(post => 
      Array.isArray(post.data.category)
        ? post.data.category
        : [post.data.category]
    ).filter(Boolean))
  );

  // Filter posts by selected tags and categories
  const filteredPosts = posts.filter(post => {
    // Tag filter
    const tagMatch =
      selectedTags.length === 0 ||
      (post.data.tags || []).some(tag => selectedTags.includes(tag));
    // Category filter
    const postCategories = Array.isArray(post.data.category)
      ? post.data.category
      : [post.data.category];
    const categoryMatch =
      selectedCategories.length === 0 ||
      postCategories.some(cat => selectedCategories.includes(cat));
    return tagMatch && categoryMatch;
  });

  // Sort filtered posts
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

      {/* Category filter */}
      <div class="categories" style={{ margin: '1em 0' }}>
       
        {allCategories.map(category => (
          <label key={category} style={{ cursor: 'pointer' }}>
            <input
              type="checkbox"
              value={category}
              checked={selectedCategories.includes(category)}
              onChange={e => {
                if (e.target.checked) {
                  setSelectedCategories([...selectedCategories, category]);
                } else {
                  setSelectedCategories(selectedCategories.filter(c => c !== category));
                }
              }}
              style={{ display: 'none' }}
            />
            <span
              class={`category${selectedCategories.includes(category) ? ' category-selected' : ''}`}
            >
              {category}
            </span>
          </label>
        ))}
        {selectedCategories.length > 0 && (
          <button
            type="button"
            class="category"
            onClick={() => setSelectedCategories([])}
            style={{ background: '#eee', marginLeft: '1em' }}
          >
            Clear All
          </button>
        )}
      </div>

      {/* Tag filter */}
      <div class="tags" style={{ margin: '1em 0' }}>
       
        {allTags.map(tag => (
          <label key={tag} style={{ cursor: 'pointer' }}>
            <input
              type="checkbox"
              value={tag}
              checked={selectedTags.includes(tag)}
              onChange={e => {
                if (e.target.checked) {
                  setSelectedTags([...selectedTags, tag]);
                } else {
                  setSelectedTags(selectedTags.filter(t => t !== tag));
                }
              }}
              style={{ display: 'none' }}
            />
            <span
              class={`tag${selectedTags.includes(tag) ? ' tag-selected' : ''}`}
            >
              {tag}
            </span>
          </label>
        ))}
        {selectedTags.length > 0 && (
          <button
            type="button"
            class="tag"
            onClick={() => setSelectedTags([])}
            style={{ background: '#eee', marginLeft: '1em' }}
          >
            Clear All
          </button>
        )}
      </div>
<div class="post-grid">
  {sortedPosts.map(post => (
    <div className="post-card" key={post.id}>
      <div className="post-card-img-container">
        <img className="post-card-img" src={post.data.image.url} width="300" alt={post.data.image.alt} />
      </div>
      <div className="post-card-content">
        <button 
          type="button"
          className="post-card-category"
          // ...category click handler...
        >
          {Array.isArray(post.data.category) ? post.data.category.join(', ') : post.data.category || 'Uncategorized'}
        </button>
        <a href={`/posts/${post.id}/`}>{post.data.title}</a>
        <p>by {post.data.author}</p>
        <p>on {new Date(post.data.pubDate).toLocaleDateString()}</p>
      </div>
    </div>
  ))}
</div>
    </div>
  );
}