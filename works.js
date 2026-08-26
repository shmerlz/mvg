/* ──────────────────────────────────────────────────────────────────────────
   THE PROJECTS — one list, read by both the index and the info pages.

   Add or edit a project here and it updates everywhere. Nothing else needs
   touching.

     slug:     the id in the address bar (work.html?w=society). Keep it
               lowercase with no spaces; changing one breaks old links.
     title:    as shown
     category: shown under the title, set in lowercase by the page itself
     video:    background loop for the index; omit and the still is used
     img:      the still — the index falls back to it, the info page shows
               it inside the TV
     focus:    background-position, to keep the subject in frame
     link:     where the TV screen goes when clicked — the film itself.
               Leave it out and the screen is just a picture.
     scene:    screenplay scene heading, set as the second title on the
               project's own page
     bts:      behind-the-scenes frames for the contact sheet. Filenames, in
               the order they should run. Empty leaves the slots reserved.
     accent:   colour the title takes on the index while it is selected
     year / role / credits: the small print on the info page
     desc:     the write-up on the info page. Empty shows placeholder copy.
   ────────────────────────────────────────────────────────────────────────── */
/* The description as it will be rendered. Shared, because the index page
   rebuilds this same block to place its slug line on it — if the two ever
   disagreed on the text, the slug would land on the wrong line. */
window.workCopy = function (w) {
  if (w.desc) return w.desc;
  return 'Description for ' + w.title + ' goes here. Two or three sentences '
    + 'on the idea behind the piece, how it came together, and what it was '
    + 'reaching for.\n\n'
    + 'A second paragraph has room for the making of it: the shoot, the '
    + 'people involved, the constraints that shaped the result.';
};

window.WORKS = [
  {
    slug: 'layback',
    title: 'Layback',
    category: 'Music Video',
    video: 'layback-bg.mp4',
    img: 'still-layback.jpg',
    accent: 'var(--green)',
    /* Set `link` and the TV screen becomes clickable — it opens the film. */
    link: 'https://www.youtube.com/watch?v=SGR6nbNuoK4&list=RDSGR6nbNuoK4&start_radio=1',
    /* The second title on the project page. Named `scene`, not `slug` —
       `slug` above is already this project's id in the URL. */
    scene: 'EXT. DESERT – DAY',
    bts: [],
    year: '',
    role: 'Directed by Merlin von Garnier',
    credits: '',
    desc: ''
  },
  {
    slug: 'society',
    title: 'Society',
    category: 'Narrative',
    video: 'society-bg.mp4',
    img: 'still-society.jpg',
    focus: '72% 48%',
    accent: 'var(--red)',
    year: '',
    role: 'Directed by Merlin von Garnier',
    credits: '',
    desc: ''
  },
  {
    slug: 'retrogression',
    title: 'Retrogression',
    category: 'Narrative',
    video: 'retrogression-bg.mp4',
    img: 'still-retrogression.jpg',
    focus: '58% 42%',
    accent: 'var(--pink)',
    year: '',
    role: 'Directed by Merlin von Garnier',
    credits: '',
    desc: ''
  },
  {
    slug: 'schoko',
    title: 'Schoko',
    category: 'Music Video',
    video: 'schoko-bg.mp4',
    img: 'still-schoko.jpg',
    year: '',
    role: 'Directed by Merlin von Garnier',
    credits: '',
    desc: ''
  },
  {
    slug: 'harmonize',
    title: 'Harmonize',
    category: 'Music Video',
    img: null,
    year: '',
    role: 'Directed by Merlin von Garnier',
    credits: '',
    desc: ''
  },
  {
    slug: 'eis-und-becherz',
    title: 'Eis&Becherz',
    category: 'Music Video',
    img: null,
    year: '',
    role: 'Directed by Merlin von Garnier',
    credits: '',
    desc: ''
  },
  {
    slug: 'vato-loco',
    title: 'Vato Loco',
    category: 'Music Video',
    img: null,
    year: '',
    role: 'Directed by Merlin von Garnier',
    credits: '',
    desc: ''
  },
  {
    slug: 'kanzi',
    title: 'Kanzi Sprachworkshops',
    category: 'Image Film',
    img: 'still-kanzi.jpg',
    year: '',
    role: 'Directed by Merlin von Garnier',
    credits: '',
    desc: ''
  }
];
