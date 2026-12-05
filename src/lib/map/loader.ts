let pending: Promise<void> | null = null;
export function loadGoogleMaps(): Promise<void> {
  if (window.google?.maps?.Map) return Promise.resolve();
  if (pending) return pending;
  pending = new Promise<void>((resolve, reject) => {
    const key = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY'];
    if (!key) { reject(new Error('The map service is not configured.')); return; }
    (window as unknown as Record<string, unknown>)['__safetrackInitMap'] = () => resolve();
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=__safetrackInitMap&channel=${import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID'] ?? ''}`;
    script.async = true;
    script.onerror = () => reject(new Error('The map could not be loaded. Please try again.'));
    document.head.appendChild(script);
  }).catch(error => { pending = null; throw error; });
  return pending!;
}
