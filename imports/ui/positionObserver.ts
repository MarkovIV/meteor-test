import { Meteor } from 'meteor/meteor';

const translationCache = new Map<string, string>();

const observedRoots = new WeakSet<HTMLElement>();

type ObservedRoot = HTMLElement;

/**
 * Watches td.__t cells: English token lives in .__t-src (Blaze-owned);
 * translated label is written only to .__t-out so Blaze updates never
 * concatenate with our DOM changes.
 */
export function startPositionTranslationObserver(rootSelector: string) {
  const root = document.querySelector(rootSelector) as ObservedRoot | null;
  if (!root || observedRoots.has(root)) {
    return;
  }
  observedRoots.add(root);

  const config: MutationObserverInit = {
    subtree: true,
    childList: true,
    characterData: true,
    characterDataOldValue: true,
  };

  const observer = new MutationObserver(() => {
    void processCells(root, observer, config);
  });

  observer.observe(root, config);
  void processCells(root, observer, config);
}

async function processCells(
  root: ObservedRoot,
  observer: MutationObserver,
  config: MutationObserverInit,
) {
  const cells = root.querySelectorAll<HTMLElement>('td.__t');
  for (const cell of cells) {
    await maybeTranslateCell(cell, root, observer, config);
  }
}

function getTranslationSpans(cell: HTMLElement) {
  const srcSpan = cell.querySelector<HTMLElement>('.__t-src');
  const outSpan = cell.querySelector<HTMLElement>('.__t-out');
  return { srcSpan, outSpan };
}

async function maybeTranslateCell(
  cell: HTMLElement,
  root: ObservedRoot,
  observer: MutationObserver,
  config: MutationObserverInit,
) {
  const { srcSpan, outSpan } = getTranslationSpans(cell);
  if (!srcSpan || !outSpan) {
    return;
  }

  const token = srcSpan.textContent?.trim() ?? '';
  if (!token) {
    outSpan.textContent = '';
    delete cell.dataset.i18nSource;
    cell.dataset.i18nDone = '0';
    return;
  }

  if (cell.dataset.i18nDone === '1' && cell.dataset.i18nSource === token) {
    return;
  }

  if (cell.dataset.i18nPending === '1') {
    const pendingFor = cell.dataset.i18nPendingToken ?? '';
    if (pendingFor === token) {
      return;
    }
  }

  cell.dataset.i18nPending = '1';
  cell.dataset.i18nPendingToken = token;
  try {
    const resolved =
      translationCache.get(token) ??
      (await Meteor.callAsync<string>('translations.resolve', token));
    translationCache.set(token, resolved);

    if (!cell.isConnected) {
      return;
    }

    const currentToken = srcSpan.textContent?.trim() ?? '';
    if (currentToken !== token) {
      return;
    }

    observer.disconnect();
    outSpan.textContent = resolved;
    cell.dataset.i18nSource = token;
    cell.dataset.i18nDone = '1';
    observer.observe(root, config);
  } finally {
    cell.dataset.i18nPending = '0';
    delete cell.dataset.i18nPendingToken;
  }
}
