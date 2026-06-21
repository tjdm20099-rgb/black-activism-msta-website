document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', String(!isOpen));
      toggle.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  const themeBtn = document.querySelector('.theme-toggle');
  const root = document.documentElement;
  const key = 'theme';

  const apply = (t) => {
    if (t === 'dark') {
      root.style.setProperty('--bg', '#0e1014');
      root.style.setProperty('--bg-2', '#181b20');
      root.style.setProperty('--text', '#e8e8e8');
      root.style.setProperty('--light', '#0e1014');
    } else {
      root.style.setProperty('--bg', '#f9f6f0');
      root.style.setProperty('--bg-2', '#eceae4');
      root.style.setProperty('--text', '#1a1a1a');
      root.style.setProperty('--light', '#ffffff');
    }
  };

  const saved = localStorage.getItem(key);
  if (saved) apply(saved);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.style.getPropertyValue('--bg').includes('0e1014') ? 'light' : 'dark';
      localStorage.setItem(key, next);
      apply(next);
    });
  }

  const searchInput = document.getElementById('site-search');
  const resultsPanel = document.getElementById('search-results');
  const resultsList = document.getElementById('results-list');
  const closeBtn = resultsPanel ? resultsPanel.querySelector('.close') : null;

  const index = [
    { title: 'Home', url: 'index.html', keywords: 'home introduction overview topics' },
    { title: 'History', url: 'history.html', keywords: 'history noble drew ali timeline founding growth' },
    { title: 'Beliefs', url: 'beliefs.html', keywords: 'beliefs identity nationality sovereignty theology' },
    { title: 'Activism', url: 'activism.html', keywords: 'activism civil rights black nationalism garvey' },
    { title: 'Legacy', url: 'legacy.html', keywords: 'legacy influence today culture modern' },
    { title: 'Resources', url: 'resources.html', keywords: 'resources books articles films study' },
    { title: 'Subscribe', url: 'subscribe.html', keywords: 'subscribe join study circle newsletter' },
    { title: 'About', url: 'about.html', keywords: 'about project credits contact' },
    { title: 'Privacy', url: 'privacy.html', keywords: 'privacy policy data collection' },
  ];

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      const q = event.target.value.trim().toLowerCase();
      if (q.length < 2) {
        if (resultsPanel) resultsPanel.hidden = true;
        if (resultsList) resultsList.innerHTML = '';
        return;
      }

      const hits = index.filter((r) => {
        const haystack = (r.title + ' ' + r.keywords).toLowerCase();
        return haystack.includes(q);
      });

      if (resultsList) {
        resultsList.innerHTML = hits
          .map((r) => `<li><a href="${r.url}">${r.title}</a></li>`)
          .join('');

        if (resultsPanel) resultsPanel.hidden = false;
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        event.preventDefault();
        searchInput.focus();
      }
      if (event.key === 'Escape' && resultsPanel && !resultsPanel.hidden) {
        resultsPanel.hidden = true;
        searchInput.value = '';
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (resultsPanel) resultsPanel.hidden = true;
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const timelineContainer = document.querySelector('.timeline');
  if (timelineContainer) {
    const sources = {
      history: [
        { year: '1913', text: 'Noble Drew Ali founds the Moorish Science Temple of America in Newark, New Jersey.' },
        { year: '1916', text: 'The movement relocates to Philadelphia, then to Chicago.' },
        { year: '1925', text: 'The movement grows to thousands of members in several northern cities.' },
        { year: '1929', text: 'Noble Drew Ali dies, and the movement begins to split into successor groups.' },
        { year: '1930s', text: 'The Nation of Islam and other successor movements appear in Detroit and Chicago.' },
        { year: '1960s', text: 'Representations and associations with Black Power and cultural nationalist movements persist.' },
        { year: '2020s', text: 'Renewed scholarly and public interest in early Black nationalist movements.' },
      ],
      legacy: [
        { year: '1929', text: 'After Ali’s death, the movement fragments into multiple organizations with contrasting practices.' },
        { year: '1930s–50s', text: 'Successor groups spread the message of identity and independence across northern cities.' },
        { year: '1960s–70s', text: 'Patterns from MSTA reappear in Black Power aesthetics and calls for community control.' },
        { year: '1990s–2000s', text: 'Digital and print media expand conversations about Black identity and nationality.' },
        { year: 'Today', text: 'MSTA history remains part of a broader current in Black self-determination thought and practice.' },
      ],
    };

    const page = timelineContainer.getAttribute('data-page') || 'history';
    const events = sources[page] || sources['history'];

    const ol = document.createElement('ol');
    events.forEach((evt) => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${evt.year}</strong> — ${evt.text}`;
      ol.appendChild(li);
    });

    timelineContainer.appendChild(ol);
  }
});
