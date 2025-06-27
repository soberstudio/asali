import { h } from 'preact';

export default function FoodCard({ name, category, desc, url, slug, }) {
  return (
    <div className="post-card">
      <a href={`/foods/${slug}`}>
        <div className="post-card-img-container">
          {url && <img src={url} alt={name} class="food-card-img" />}
        </div>
        <div className="post-card-content">
          <button className="post-card-category">{category}</button>
          <h3 className="food-card-title">{name}</h3>
          <p>{desc}</p>
        </div>
      </a>
    </div>
  );
}
