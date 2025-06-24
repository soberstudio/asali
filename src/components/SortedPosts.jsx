export default function BlogPost({ post }) {
return (
  <>
    <div class="post-card">
      <ul class="post-list">
        <li>
          <a href={`/posts/${post.id}/`}>{post.data.title}</a>
          <p>by {post.data.author}</p>
          <p>on {new Date(post.data.pubDate).toLocaleDateString()}</p>
        </li>
      </ul>
    </div>
 
  </>
);
}