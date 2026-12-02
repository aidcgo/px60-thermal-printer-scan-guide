// Offline example only. No device, network or vendor SDK operations.
export function scanToText(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length > 4096)
    throw new Error('Expected a non-empty bounded text identifier');
  return value;
}
export function transition(state, event) {
  const next = {
    draft: { validated: 'ready' },
    ready: { dispatch: 'pending' },
    pending: { confirmed: 'printed', interrupted: 'unknown', rejected: 'failed' },
    unknown: { operator_confirms_printed: 'printed', operator_authorizes_reprint: 'ready' },
    failed: { operator_authorizes_retry: 'ready' },
    printed: {}
  }[state]?.[event];
  if (!next) throw new Error(`Unsupported transition: ${state}/${event}`);
  return next;
}
