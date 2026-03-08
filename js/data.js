/* ═══════════════════════════════════════════
   Community Sports Club — Data File
   Edit this file to update club content!
   ═══════════════════════════════════════════ */

const ClubData = {

  /* ── CLUB INFO ── Edit these details */
  info: {
    name:     'Community Sports Club',
    city:     'Karlsruhe, Germany',
    address:  'Sportplatz Str. 12, 76131 Karlsruhe',
    email:    'info@communitysportsclub.de',
    phone:    '+49 721 000 0000',
    training: 'Tue & Thu 18:30',
    founded:  '2007',
    tagline:  'Connecting People Through Sport',
    season:   'Season 2025'
  },

  /* ── STATS ── Shown in the homepage bar */
  stats: [
    { num: '250+', label: 'Members' },
    { num: '18',   label: 'Years Active' },
    { num: '6',    label: 'Sport Teams' },
    { num: '40+',  label: 'Events / Year' }
  ],

  /* ── NEWS ── Add/remove articles here */
  news: [
    {
      id: 1, emoji: '🏆',
      title: "Men's Team Wins Regional Championship!",
      cat: 'Match Result', date: '2025-03-15',
      desc: "An incredible performance saw our men's team clinch the regional title for the second year in a row!"
    },
    {
      id: 2, emoji: '🌱',
      title: 'Summer Season Training Starts April 1st',
      cat: 'Announcement', date: '2025-03-10',
      desc: 'Outdoor summer sessions begin next month. All skill levels welcome — come along and give it a try!'
    },
    {
      id: 3, emoji: '👦',
      title: 'Youth Sign-Ups Now Open for 2025',
      cat: 'Youth Programme', date: '2025-03-05',
      desc: 'Children aged 6–16 can now register for our youth programme. Fun, safe, and professional coaching every Saturday.'
    },
    {
      id: 4, emoji: '🎉',
      title: 'Annual Club Night — March 20th',
      cat: 'Club Event', date: '2025-03-01',
      desc: 'Join us for our annual club night with food, prizes, and highlights from the season. Families very welcome!'
    }
  ],

  /* ── EVENTS ── Add/remove events here */
  events: [
    {
      id: 1,
      title: 'Spring Training Session — All Members',
      date: '2025-03-22',
      location: '📍 Main Ground, Karlsruhe · 🕕 18:30 – 20:30',
      type: 'badge-green', typeLabel: 'Training'
    },
    {
      id: 2,
      title: 'Annual Club Night & Awards Evening',
      date: '2025-03-20',
      location: '📍 Club Hall, Karlsruhe · 🕗 19:00 – 22:00',
      type: 'badge-gold', typeLabel: 'Social'
    },
    {
      id: 3,
      title: 'Friendly Match vs. Heidelberg Sports Club',
      date: '2025-03-29',
      location: '📍 Away — Heidelberg · 🕚 11:00 Kick-off',
      type: 'badge-blue', typeLabel: 'Match'
    },
    {
      id: 4,
      title: 'Summer Season Outdoor Training Begins',
      date: '2025-04-01',
      location: '📍 Main Ground, Karlsruhe · 🕕 18:30 – 20:30',
      type: 'badge-green', typeLabel: 'Training'
    },
    {
      id: 5,
      title: 'Cricket League — Home Fixture',
      date: '2025-04-12',
      location: '📍 Cricket Ground, Karlsruhe · 🕚 11:00',
      type: 'badge-blue', typeLabel: 'Match'
    },
    {
      id: 6,
      title: 'Family Fun Day — Open to All',
      date: '2025-04-26',
      location: '📍 Main Ground, Karlsruhe · 🕚 11:00 – 16:00 · Free entry',
      type: 'badge-gold', typeLabel: 'Social'
    }
  ],

  /* ── PHOTOS ── Managed via Admin Panel */
  photos: []

};
