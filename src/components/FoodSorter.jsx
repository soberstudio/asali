import { useState } from 'preact/hooks';
import FoodCard from './FoodCard.jsx';

export default function FoodSorter({ foods }) {
  const allCategories = Array.from(new Set(foods.map(f => f.category).filter(Boolean)));
  const [selectedCategories, setSelectedCategories] = useState([]);

  const filteredFoods =
    selectedCategories.length === 0
      ? foods
      : foods.filter(f => selectedCategories.includes(f.category));

  return (
    <div>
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
      <div class="post-grid">
        {filteredFoods.map(row => (
 <FoodCard
  name={row.name}
  desc={row.desc}
  category={row.category}
  url={row.url}
  slug={row.slug}
/>
        ))}
      </div>
    </div>
  );
}
