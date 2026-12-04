'use client';

import {useLinkStatus} from 'next/link';

/**
 * Put inside a link that opens the Project panel: from the click until the
 * panel arrives, the photo in the link is softly blurred (globals.css).
 */
export function PanelOpening() {
  const {pending} = useLinkStatus();
  return <span hidden data-panel-opening={pending} />;
}

/** In the panel's Anterior / Următor links: the shown work fades back while the next one loads. */
export function PanelTurning() {
  const {pending} = useLinkStatus();
  return <span hidden data-turning={pending || undefined} />;
}
