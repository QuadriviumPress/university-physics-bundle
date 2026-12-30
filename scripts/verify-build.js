// Expected contents of the built site. The checks live in eleventy-tools.
import { verifyCnxml } from '@quadriviumpress/eleventy-tools/cnxml.js';

verifyCnxml({
  // Content pages in each volume.
  volumes: {
    'university-physics-volume-1': 124,
    'university-physics-volume-2': 119,
    'university-physics-volume-3': 95,
  },
  // Pages repeated in a later volume, which name the first copy as canonical.
  canonicals: 16,
  // Pages with a learning objectives box.
  abstracts: 270,
  spotChecks: [
    {
      page: 'university-physics-volume-1/1-introduction',
      name: 'chapter 1 opens with splash Figure 1.1',
      ok: html => html.includes('class="splash"') && html.includes('Figure 1.1'),
    },
    {
      page: 'university-physics-volume-1/1-3-unit-conversion',
      name: 'Example 1.2 and struck-out units in 1-3-unit-conversion',
      ok: html =>
        html.includes('data-label="Example 1.2"') && (html.match(/menclose/g) || []).length >= 3,
    },
  ],
});
