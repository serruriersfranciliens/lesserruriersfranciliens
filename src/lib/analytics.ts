// Umami custom events for the contact actions, recorded next to each pageview.
// The tracker script is in Layout.astro and only loads when PUBLIC_UMAMI_WEBSITE_ID
// is set, so `window.umami` is optional everywhere (e.g. local dev).

// Arrival on a city page, so a funnel can start on any of them: Umami funnel steps
// match one exact path, they cannot match the /serrurier-… family.
if (location.pathname.startsWith('/serrurier-')) window.umami?.track('page_ville');

// Contact action triggered by a link, from its href.
function actionOf(href: string): string | undefined {
  if (href.startsWith('tel:')) return 'appel';
  if (href.startsWith('mailto:')) return 'email';
  if (href.startsWith('https://wa.me/')) return 'whatsapp';
  return undefined;
}

// Delegated click listener: every contact link on the site is covered, including the
// ones inside legal texts, without tagging each anchor. The optional `data-cta`
// attribute on a container tells where the button sits (header, barre-mobile…).
// Links inside a `data-analytics-ignore` block are skipped (e.g. the mediator's).
document.addEventListener('click', (event) => {
  const target = event.target;
  const link = target instanceof Element ? target.closest('a[href]') : null;
  if (!link || link.closest('[data-analytics-ignore]')) return;

  const action = actionOf(link.getAttribute('href') ?? '');
  if (!action) return;

  window.umami?.track(action, {
    emplacement: link.closest('[data-cta]')?.getAttribute('data-cta') ?? 'contenu',
  });
});
