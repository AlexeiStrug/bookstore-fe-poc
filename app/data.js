// Folio portal — shared mock data. Assigns to window.FOLIO_DATA.
(function () {
  // Lucide icon name per genre (rendered in screens)
  const GENRES = [
    { id: 'fantasy', label: 'Fantasy', icon: 'wand-sparkles', count: 842,
      subgenres: ['Romantic', 'Humorous', 'Adventure', 'Urban', 'Cozy', 'Magic Academies', 'Dark', 'Epic', 'Combat', 'Slavic'] },
    { id: 'scifi', label: 'Science Fiction', icon: 'rocket', count: 511,
      subgenres: ['Comedy', 'Romantic', 'Hard', 'Cyberpunk', 'Steampunk', 'Dystopian'] },
    { id: 'romance', label: 'Contemporary Romance', icon: 'heart', count: 677,
      subgenres: ['Contemporary', 'Suspense', 'Romantic Comedy', 'Dark Romance'] },
    { id: 'romfantasy', label: 'Romantic Fantasy', icon: 'sparkle', count: 304, subgenres: [] },
    { id: 'transmigration', label: 'Transmigration', icon: 'repeat', count: 188,
      subgenres: ['Other World (F)', 'Other World (M)', 'Time (F)', 'Time (M)', 'Body (F)', 'Body (M)'] },
    { id: 'erotica', label: 'Erotica', icon: 'flame', count: 142,
      subgenres: ['Fantasy', 'Sci-Fi', 'Romantic', 'Hardcore'] },
    { id: 'historical', label: 'Historical Fiction', icon: 'scroll', count: 231,
      subgenres: ['Romance', 'Fiction', 'Gothic'] },
    { id: 'academies', label: 'Magic Academies', icon: 'graduation-cap', count: 167, subgenres: [] },
    { id: 'asian', label: 'Asian Fantasy', icon: 'swords', count: 213,
      subgenres: ['Wuxia', 'Xianxia', 'Isekai'] },
    { id: 'mystery', label: 'Mystery / Detective', icon: 'search', count: 298,
      subgenres: ['Classic', 'Magical', 'Historical'] },
    { id: 'litrpg', label: 'LitRPG', icon: 'gamepad-2', count: 143,
      subgenres: ['LitRPG', 'RealRPG', 'Boyar-Anime'] },
  ];

  const B = (title, author, genre, theme, rating, ratingCount, price, extra) =>
    Object.assign({ title, author, genre, theme, rating, ratingCount, price }, extra || {});

  const BOOKS = [
    B('The Ember Throne', 'Rae Vance', 'Epic Fantasy', 'ink', 4.7, 1284, 4.99, { gid:'fantasy', tags:['Bestseller'], pages:512 }),
    B('Neon Static', 'Kofi Osei', 'Cyberpunk', 'night', 4.4, 512, 0, { gid:'scifi', tags:['Free'], pages:288 }),
    B('Letters We Never Sent', 'Min Calloway', 'Contemporary Romance', 'ember', 4.9, 3120, 2.99, { gid:'romance', tags:['New'], pages:344 }),
    B('River of Nine Blades', 'Liang Wen', 'Wuxia', 'forest', 4.6, 880, 5.99, { gid:'asian', pages:602 }),
    B('The Quiet Hour', 'Dana Marsh', 'Mystery', 'paper', 4.3, 421, 3.49, { gid:'mystery', pages:276 }),
    B('Saltglass City', 'Iris Boon', 'Dystopian', 'night', 4.2, 233, 3.99, { gid:'scifi', pages:410 }),
    B('A Court of Quiet Magic', 'Rae Vance', 'Romantic Fantasy', 'plum', 4.8, 2044, 4.49, { gid:'romfantasy', tags:['Bestseller'], pages:488 }),
    B('The Tenth Door', 'Owen Pryce', 'Dark Fantasy', 'ink', 4.5, 712, 4.99, { gid:'fantasy', pages:533 }),
    B('Brewed for Trouble', 'Posy Hale', 'Cozy Fantasy', 'forest', 4.6, 1502, 1.99, { gid:'fantasy', tags:['Sale'], pages:301 }),
    B('Heartwire', 'Kofi Osei', 'Romantic Sci-Fi', 'ember', 4.1, 188, 2.49, { gid:'scifi', pages:266 }),
    B('Gilded Ashes', 'Noor Hadid', 'Gothic Historical', 'plum', 4.7, 654, 3.99, { gid:'historical', pages:392 }),
    B('Frostmark Academy', 'Edda Lind', 'Magic Academies', 'night', 4.4, 990, 0, { gid:'academies', tags:['Free'], pages:355 }),
    B('The Cartographer\u2019s Wife', 'Dana Marsh', 'Historical Fiction', 'paper', 4.5, 377, 4.29, { gid:'historical', pages:430 }),
    B('Boss of the Iron Ward', 'Liang Wen', 'Boyar-Anime', 'ink', 4.0, 142, 2.99, { gid:'litrpg', pages:288 }),
    B('Spindrift', 'Min Calloway', 'Suspense Romance', 'ember', 4.8, 1820, 3.49, { gid:'romance', tags:['New'], pages:312 }),
    B('Xianxia: The Pale Sect', 'Liang Wen', 'Xianxia', 'forest', 4.3, 502, 5.49, { gid:'asian', pages:710 }),
  ];

  const DESC = 'When the old throne cools, a hedge-witch and a disgraced cartographer must redraw the borders of a kingdom that no longer remembers their names. A sweeping, character-driven epic about maps, memory, and the cost of keeping a promise.';

  // Sample "first pages" — shown in the Read-sample reader. Each string is a paragraph.
  const SAMPLE = [
    'The throne had been cold for three days before anyone dared to sit beside it.',
    'Maren found the cartographer where the rumors said he would be — at the back of the Inkpot, a tavern that smelled of tallow and wet wool, bent over a map he was either mending or ruining. She could not tell which. His hands moved with the particular carelessness of a man who had decided the work no longer mattered.',
    '\u201cYou\u2019re the one they exiled,\u201d she said, sitting without being asked. \u201cThe king\u2019s mapmaker.\u201d',
    '\u201cThe late king,\u201d he corrected, not looking up. \u201cAnd they didn\u2019t exile me. They simply stopped paying me, which amounts to the same thing in a smaller hand.\u201d',
    'Maren set the coin on the table between them. It was old \u2014 older than the kingdom, older than the borders he had spent his life drawing. He looked at it for a long moment, and for the first time, he set down his pen.',
    '\u201cWhere did you get this,\u201d he said. It was not a question. It was the sound of a man remembering something he had worked very hard to forget.',
    '\u201cThe same place you got the scar you keep your sleeve over,\u201d Maren said. \u201cThe edge of the map. The part you were told not to draw.\u201d',
    'Outside, the bells began to ring for the third night of mourning, and somewhere past the city walls, in a country that had no name on any of his maps, something very old turned over in its sleep and began, slowly, to wake.',
  ];

  const SAMPLE_NOTE = 'End of sample \u00b7 7 pages';

  const BLOG = [
    { id:1, author:'Rae Vance', title:'Writing the slow middle of an epic', excerpt:'The sagging middle isn\u2019t a problem to fix \u2014 it\u2019s where your characters decide who they\u2019ll become. Here\u2019s how I outline act two.', date:'Jun 14', read:'6 min', theme:'ink' },
    { id:2, author:'Min Calloway', title:'On writing a kissing scene that earns it', excerpt:'Tension is a promise. Pay it off too early and the rest of the book deflates. A few rules I keep taped above my desk.', date:'Jun 10', read:'4 min', theme:'ember' },
    { id:3, author:'Kofi Osei', title:'Cyberpunk without the clich\u00e9s', excerpt:'Rain, neon, noodles. We\u2019ve seen it. Building a believable future means choosing which three details to obsess over.', date:'Jun 2', read:'7 min', theme:'night' },
  ];

  const USER = {
    name: 'Rae Vance', handle: '@raevance', role: 'author',
    pen: 'M. Calloway', followers: 9243, following: 184, books: 7, bio: 'Writes epic & romantic fantasy. Tea-fueled. Two pen names, one overactive imagination.',
    library: { reading: 3, want: 24, read: 88, fav: 12, purchased: 41, gift: 5 },
  };

  window.FOLIO_DATA = { GENRES, BOOKS, DESC, SAMPLE, SAMPLE_NOTE, BLOG, USER };
})();
