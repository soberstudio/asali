import { h } from 'preact';

export default function FoodCard({ name, category, desc, url, slug, size = "normal" }) {
  const cardClass = size === "small" ? "post-card post-card-small" : "post-card";
  const imgClass = size === "small" ? "food-card-img food-card-img-small" : "food-card-img";
  
  return (
    <div className={cardClass}>
      <a href={`/food/${slug}`}>
        <div className="post-card-img-container">
          {url && <img src={url} alt={name} className={imgClass} />}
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
