'use client';

import { CloseIcon } from '@/components/icons/Icons';
import { announcement } from '@/config/practice';
import type { JSX } from 'react';
import { useState, useSyncExternalStore } from 'react';
import styles from './AnnouncementBanner.module.css';

const storageKey = `announcement-dismissed:${announcement.id}`;

function subscribe(): () => void {
  return () => {};
}

function isExpired(): boolean {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(new Date());
  return today > announcement.endDate;
}

function isDismissed(): boolean {
  try {
    return sessionStorage.getItem(storageKey) === '1';
  } catch {
    return false;
  }
}

export function AnnouncementBanner(): JSX.Element | null {
  const [closed, setClosed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  // Op de server onzichtbaar; na hydratatie beslissen einddatum en sessionStorage.
  const shouldShow = useSyncExternalStore(
    subscribe,
    () => !isExpired() && !isDismissed(),
    () => false
  );
  const visible = shouldShow && !closed;

  function dismiss(): void {
    setClosed(true);
    try {
      sessionStorage.setItem(storageKey, '1');
    } catch {
      // sessionStorage niet beschikbaar: banner sluit enkel voor deze weergave
    }
  }

  if (!visible) {
    return null;
  }

  return (
    <section className={styles.banner} aria-labelledby="mededeling-titel">
      <div className={styles.inner}>
        <div className={styles.text}>
          <p>
            <strong id="mededeling-titel">Belangrijke mededeling:</strong> {announcement.summary}{' '}
            <button
              type="button"
              className={styles.more}
              aria-expanded={expanded}
              aria-controls="mededeling-tekst"
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? 'Lees minder' : 'Lees meer'}
            </button>
          </p>
          {expanded && (
            <div id="mededeling-tekst" className={styles.full}>
              <p>Beste klanten,</p>
              <p>Gedurende de eindejaarsperiode zal de praktijk gesloten zijn op volgende dagen:</p>
              <ul>
                <li>
                  Vrijdag <strong>18 december</strong>: <strong>GESLOTEN o.w.v. stocktelling</strong>. Wij zijn die dag
                  NIET bereikbaar. U kan een boodschap inspreken op het antwoordapparaat, wij bellen zo snel mogelijk
                  terug.
                </li>
                <li>
                  Donderdag <strong>24 december</strong>: <strong>GESLOTEN vanaf 12u00</strong>
                </li>
                <li>
                  Vrijdag <strong>25 december</strong>: <strong>KERSTDAG: GESLOTEN</strong>
                </li>
                <li>
                  Donderdag <strong>31 december</strong>: <strong>GESLOTEN vanaf 12u00</strong>
                </li>
                <li>
                  Vrijdag <strong>01 januari 2027</strong>: <strong>GESLOTEN</strong>
                </li>
              </ul>
              <p>
                Voor zeer dringende gevallen kan u wel terecht bij de collega van wacht. Het nummer van de wachtdienst
                staat op het antwoordapparaat.
              </p>
              <p>
                Langs deze weg willen wij jullie allen een heel fijn jaareinde en een spetterend begin van 2027 wensen!
              </p>
              <p>Het team van DAP De Beleyr,</p>
              <p>Ingrid, Katrijn en Kimberly</p>
              <p>Julie, Niels en Koen</p>
            </div>
          )}
        </div>
        <button type="button" className={styles.close} onClick={dismiss} aria-label="Mededeling sluiten">
          <CloseIcon />
        </button>
      </div>
    </section>
  );
}
