/* src/pages/Services/Services.jsx */
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import SearchBar from '../../components/SearchBar/SearchBar';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { api } from '../../services/api';
const Services = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';

  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadServicesData = async () => {
      try {
        const [cats, servs] = await Promise.all([
          api.getCategories(),
          api.getServices()
        ]);
        setCategories(cats);
        setServices(servs);
      } catch (err) {
        console.error('Failed to load services', err);
      } finally {
        setLoading(false);
      }
    };
    loadServicesData();
  }, []);

  const handleCategoryChange = (catId) => {
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  // Filter logic
  const filteredServices = services.filter((service) => {
    const matchesCategory = categoryParam === 'all' || service.categoryId === categoryParam;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div>
      <PageBanner
        title="Our Services"
        subtitle="Search and browse our premium online assistance categories. Quick execution guaranteed."
      />

      <section className="section-padding">
        <div className="container">
          
          {/* Search bar */}
          <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search Aadhaar, PAN, Passport, Certificates..." />

          {/* Category Filter Tags */}
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3.5rem' }}>
            <button
              onClick={() => handleCategoryChange('all')}
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: '9999px',
                fontSize: '0.9rem',
                fontWeight: 600,
                border: '1px solid var(--color-border)',
                background: categoryParam === 'all' ? 'var(--color-primary)' : 'var(--color-card-dark)',
                color: categoryParam === 'all' ? 'var(--color-bg-dark)' : 'var(--color-text-main)',
                transition: 'var(--transition-fast)',
                cursor: 'pointer'
              }}
            >
              All Services
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '9999px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  border: '1px solid var(--color-border)',
                  background: categoryParam === cat.id ? 'var(--color-primary)' : 'var(--color-card-dark)',
                  color: categoryParam === cat.id ? 'var(--color-bg-dark)' : 'var(--color-text-main)',
                  transition: 'var(--transition-fast)',
                  cursor: 'pointer'
                }}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          {filteredServices.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  title={service.title}
                  description={service.shortDesc}
                  category={service.categoryName}
                  slug={service.slug}
                  price={service.price}
                />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1.5rem', marginBottom: '0.5rem' }}>No Services Found</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>Try refining your search terms or category selection.</p>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default Services;
