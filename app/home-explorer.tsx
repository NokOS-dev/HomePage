'use client';

import { type KeyboardEvent, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { type Locale, type SitePage, pageHref } from './site-content';
import styles from './home.module.css';

type ExplorerItem = {
  page: Exclude<SitePage, 'home'>;
  label: string;
  description: string;
  status: string;
};

export function HomeExplorer({
  items,
  locale,
  labelId,
  linkLabel,
}: {
  items: readonly [ExplorerItem, ...ExplorerItem[]];
  locale: Locale;
  labelId: string;
  linkLabel: string;
}) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;

    switch (event.key) {
      case 'ArrowLeft':
        next = (index + items.length - 1) % items.length;
        break;
      case 'ArrowRight':
        next = (index + 1) % items.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = items.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setSelected(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className={styles.explorer}>
      <div className={styles.tabList} role="tablist" aria-labelledby={labelId}>
        {items.map((item, index) => (
          <button
            key={item.page}
            ref={(button) => {
              buttons.current[index] = button;
            }}
            className={styles.previewTab}
            type="button"
            role="tab"
            id={`${id}-${item.page}-tab`}
            aria-controls={`${id}-${item.page}-panel`}
            aria-selected={index === selected}
            tabIndex={index === selected ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => moveTab(event, index)}
          >
            <span className={styles.tabIcon} data-section={item.page} aria-hidden="true" />
            {item.label}
          </button>
        ))}
      </div>

      {items.map((item, index) => (
        <section
          key={item.page}
          className={styles.previewPanel}
          id={`${id}-${item.page}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-${item.page}-tab`}
          hidden={index !== selected}
        >
          <div>
            <span className={styles.previewStatus}>{item.status}</span>
            <p>{item.description}</p>
          </div>
          <Link className={styles.previewLink} href={pageHref(locale, item.page)}>
            {linkLabel} <span aria-hidden="true">↗</span>
          </Link>
        </section>
      ))}
    </div>
  );
}
