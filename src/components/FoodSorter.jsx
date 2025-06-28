import { useState, useRef, useEffect } from 'preact/hooks';
import FoodCard from './FoodCard.jsx';

export default function FoodSorter({ foods }) {
  const allCategories = Array.from(new Set(foods.map(f => f.category).filter(Boolean)));
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(3);
  const loaderRef = useRef(null);

  // Filter foods by search and category
  const filteredFoods = foods.filter(f => {
    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(f.category);
    const matchesSearch =
      !search ||
      (f.name && f.name.toLowerCase().includes(search.toLowerCase())) ||
      (f.desc && f.desc.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const foodsToShow = filteredFoods.slice(0, visibleCount);

  // Infinite scroll effect
  useEffect(() => {
    if (visibleCount >= filteredFoods.length) return;
    const observer = new window.IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setVisibleCount(v => Math.min(v + 3, filteredFoods.length));
        }
      },
      { threshold: 1 }
    );
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [visibleCount, filteredFoods.length]);

  // Reset visibleCount when filters/search change
  useEffect(() => {
    setVisibleCount(3);
  }, [search, selectedCategories]);

  return (
    <div>
<div style={{ position: 'relative', margin: '1em 0' }}>
  <input
    type="search"
    inputmode="search"
    enterkeyhint="search"
    placeholder="Search foods..."
    value={search}
    onInput={e => setSearch(e.target.value)}
    onKeyDown={e => {
      if (e.key === 'Enter') {
        e.target.blur();
      }
    }}
    style={{ 
      padding: '0.5em', 
      paddingRight: search ? '2.5em' : '0.5em', 
      fontSize: '1em', 
      width: '100%',
      boxSizing: 'border-box',

    }}
  />
  {search && (
    <button
      type="button"
      onClick={() => setSearch('')}
      style={{
        position: 'absolute',
        right: '8px',
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'none',
        border: 'none',
        fontSize: '16px',
        cursor: 'pointer',
        color: '#666',
        padding: '4px',
        lineHeight: 1,
        borderRadius: '50%'
      }}
      onMouseEnter={e => e.target.style.background = '#f0f0f0'}
      onMouseLeave={e => e.target.style.background = 'none'}
      aria-label="Clear search"
    >
      clear
    </button>
  )}
</div>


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
        {foodsToShow.map(row => (
          <FoodCard
            key={row.slug || row.name}
            name={row.name}
            desc={row.desc}
            category={row.category}
            url={row.url}
            slug={row.slug}
          />
        ))}
      </div>
      {visibleCount < filteredFoods.length && (
        <div ref={loaderRef} style={{ height: '40px', textAlign: 'center', margin: '2em 0' }}>
          <span style={{ color: '#888' }}>Loading more...</span>
        </div>
      )}
    </div>
  );
}
