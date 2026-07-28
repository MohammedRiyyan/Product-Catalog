import { useState, useMemo, useCallback } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import SortDropdown from './components/SortDropdown';
import ProductGrid from './components/ProductGrid';
import products, { categories, sortOptions } from './data/products';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [cartCount] = useState(3);

  // Compute product counts per category (before search filtering)
  const productCounts = useMemo(() => {
    const counts = {};
    categories.forEach((cat) => {
      if (cat === 'All') {
        counts[cat] = products.length;
      } else {
        counts[cat] = products.filter((p) => p.category === cat).length;
      }
    });
    return counts;
  }, []);

  // Filter products using filter() — demonstrates filter + search logic
  const filteredProducts = useMemo(() => {
    let result = products;

    // Category filter
    if (activeCategory !== 'All') {
      result = result.filter((product) => product.category === activeCategory);
    }

    // Search filter — matches name, description, category, or tags
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Sorting
    const sorted = [...result];
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'reviews':
        sorted.sort((a, b) => b.reviews - a.reviews);
        break;
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // 'featured' — original order
        break;
    }

    return sorted;
  }, [searchQuery, activeCategory, sortBy]);

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value);
  }, []);

  const handleCategoryChange = useCallback((category) => {
    setActiveCategory(category);
  }, []);

  const handleSortChange = useCallback((value) => {
    setSortBy(value);
  }, []);

  return (
    <div className="app">
      <div className="app__bg-glow app__bg-glow--1" />
      <div className="app__bg-glow app__bg-glow--2" />
      <div className="app__bg-glow app__bg-glow--3" />

      <Header cartCount={cartCount} />

      <main className="main">
        <div className="main__container">
          <section className="hero" id="hero-section">
            <h2 className="hero__title">
              Discover <span className="hero__title-accent">Premium</span> Tech
            </h2>
            <p className="hero__subtitle">
              Hand-picked gadgets and gear for the modern creator, gamer, and professional.
            </p>
          </section>

          <section className="toolbar" id="toolbar-section">
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              resultCount={filteredProducts.length}
              totalCount={products.length}
            />
            <div className="toolbar__controls">
              <CategoryFilter
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
                productCounts={productCounts}
              />
              <SortDropdown
                sortBy={sortBy}
                onSortChange={handleSortChange}
                sortOptions={sortOptions}
              />
            </div>
          </section>

          <section className="results-info" id="results-info">
            <span className="results-info__count">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            </span>
            {activeCategory !== 'All' && (
              <span className="results-info__filter">
                in <strong>{activeCategory}</strong>
                <button
                  className="results-info__clear"
                  onClick={() => setActiveCategory('All')}
                >
                  ✕
                </button>
              </span>
            )}
          </section>

          <ProductGrid products={filteredProducts} />
        </div>
      </main>

      <footer className="footer" id="app-footer">
        <div className="footer__container">
          <p className="footer__text">
            &copy; 2026 CurateStore — Built with React. Crafted with care.
          </p>
          <div className="footer__links">
            <a href="#" className="footer__link">Privacy</a>
            <a href="#" className="footer__link">Terms</a>
            <a href="#" className="footer__link">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
