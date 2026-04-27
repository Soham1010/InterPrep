'use client';

import styles from './CategoryTabs.module.css';

type Category = 'behavioral' | 'technical' | 'situational';

interface CategoryTabsProps {
  activeCategory: Category;
  onChange: (category: Category) => void;
  counts: Record<Category, number>;
}

const labels: Record<Category, string> = {
  behavioral: 'Behavioral',
  technical: 'Technical',
  situational: 'Situational'
};

export default function CategoryTabs({ activeCategory, onChange, counts }: CategoryTabsProps) {
  return (
    <div className={styles.tabs}>
      {(Object.keys(labels) as Category[]).map((category) => (
        <button
          key={category}
          className={`${styles.tab} ${activeCategory === category ? styles.active : ''}`}
          onClick={() => onChange(category)}
        >
          <span>{labels[category]}</span>
          <span className={styles.count}>{counts[category]}</span>
        </button>
      ))}
    </div>
  );
}