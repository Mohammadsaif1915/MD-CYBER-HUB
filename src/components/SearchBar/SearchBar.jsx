/* src/components/SearchBar/SearchBar.jsx */
import React, { useState } from 'react';
import { IoSearchOutline, IoCloseCircleOutline } from 'react-icons/io5';
import styles from './SearchBar.module.css';

const SearchBar = ({ value, onChange, placeholder = 'Search for services...' }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`${styles.searchContainer} ${isFocused ? styles.searchContainerFocus : ''}`}>
      <span className={styles.searchIcon}>
        <IoSearchOutline size={20} />
      </span>
      <input
        type="text"
        className={styles.searchInput}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {value && (
        <button className={styles.clearBtn} onClick={() => onChange('')} aria-label="Clear search">
          <IoCloseCircleOutline size={20} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
