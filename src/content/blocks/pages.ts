import { defineBlock, type BlockDef } from '../block';
import { SCHEDULE_FIELDS, type Field } from '../fields';
import { ICON_OPTIONS } from '../icons';

/* ------------------------------------------------------------------ helpers */

const text = (key: string, label: string, extra: Partial<Field> = {}): Field => ({ key, label, type: 'text', ...extra });
const area = (key: string, label: string, extra: Partial<Field> = {}): Field => ({ key, label, type: 'textarea', ...extra });
const link = (key: string, label: string, extra: Partial<Field> = {}): Field => ({
  key, label, type: 'url', help: 'A page on this site (e.g. /contact) or a full web address (https://…).', ...extra,
});
const img = (key: string, label: string, extra: Partial<Field> = {}): Field => ({ key, label, type: 'imageUrl', ...extra });
const icon = (key: string, label = 'Icon', extra: Partial<Field> = {}): Field => ({ key, label, type: 'icon', options: ICON_OPTIONS, half: true, ...extra });
const hide = (what: string): Field => ({ key: 'hidden', label: `Hide ${what}`, type: 'toggle', help: 'Turn on to remove this section from the website without deleting its content.' });
const tabLabel: Field = { key: 'tabLabel', label: 'Tab label', type: 'text', half: true, help: 'Name of the shortcut tab under the page header that scrolls to this section.' };

/* ================================================================ ABOUT PAGE */

export interface AboutHero {
  title: string; subtitle: string; badge: string; tabLabel: string;
  eyebrow: string; headingStart: string; headingHighlight: string; headingEnd: string;
  intro: string; body: string;
  pillars: { icon: string; title: string; text: string }[];
  primaryLabel: string; primaryHref: string; secondaryLabel: string; secondaryHref: string;
  image: string; imageAlt: string; imageTag: string; imageTitle: string; imageLocation: string;
  badgeValue: string; badgeTitle: string; badgeText: string;
  ratingLabel: string; ratingValue: string;
  statsEyebrow: string; statsHeading: string;
  stats: { label: string; value: string; sub: string }[];
}

export const aboutHeroBlock = defineBlock<AboutHero>({
  key: 'about-page',
  group: 'About page',
  label: 'Header, overview & numbers',
  description: 'The page title, the opening "overview" section with its photo, the three pillars and the "Mall by the numbers" row.',
  page: '/about',
  fields: [
    text('title', 'Page title', { half: true }),
    text('badge', 'Small badge above the title', { half: true }),
    area('subtitle', 'Header subtitle'),
    tabLabel,
    text('eyebrow', 'Overview: small red label', { half: true }),
    text('headingStart', 'Overview heading (start)', { half: true }),
    text('headingHighlight', 'Overview heading (red part)', { half: true }),
    text('headingEnd', 'Overview heading (end)', { half: true }),
    { key: 'intro', label: 'Overview: first paragraph', type: 'richtext', help: 'Use bold for words you want to stand out.' },
    { key: 'body', label: 'Overview: second paragraph', type: 'richtext' },
    {
      key: 'pillars', label: 'Pillars (small cards under the text)', type: 'list', itemTitle: 'title', itemName: 'pillar', max: 6,
      itemDefaults: { icon: 'star' },
      fields: [icon('icon'), text('title', 'Title', { half: true }), area('text', 'Short text')],
    },
    text('primaryLabel', 'Red button text', { half: true }), link('primaryHref', 'Red button link', { half: true }),
    text('secondaryLabel', 'White button text', { half: true }), link('secondaryHref', 'White button link', { half: true }),
    img('image', 'Main photo', { preset: 'cover' }),
    text('imageAlt', 'Photo description (for screen readers)', { half: true }),
    text('imageTag', 'Label on the photo', { half: true }),
    text('imageTitle', 'Title on the photo', { half: true }),
    text('imageLocation', 'Location line on the photo', { half: true }),
    text('badgeValue', 'Floating badge: big number', { half: true, placeholder: 'e.g. 10+' }),
    text('badgeTitle', 'Floating badge: title', { half: true }),
    text('badgeText', 'Floating badge: text'),
    text('ratingLabel', 'Top badge: label', { half: true }),
    text('ratingValue', 'Top badge: value', { half: true }),
    text('statsEyebrow', 'Numbers: small label', { half: true }),
    text('statsHeading', 'Numbers: heading', { half: true }),
    {
      key: 'stats', label: 'Numbers', type: 'list', itemTitle: 'label', itemName: 'number', max: 12,
      fields: [text('label', 'Label', { half: true }), text('value', 'Value', { half: true, placeholder: 'e.g. 500+' }), text('sub', 'Small text underneath')],
    },
  ],
  defaults: {
    title: 'About',
    subtitle: 'Chipledhunga’s shopping, dining, and cinema landmark since 2015.',
    badge: '',
    tabLabel: 'Overview',
    eyebrow: '',
    headingStart: 'Built by Pokhara’s ',
    headingHighlight: 'Entrepreneurs',
    headingEnd: '',
    intro: 'Under the leadership of Founding Chairman <strong>Bindu Kumar Thapa</strong> while he was the VP of <strong>Pokhara Chamber of Commerce &amp; Industry</strong>, he initiated the vision for <strong>Pokhara Trade Mall</strong>—uniting over 60 local entrepreneurs at Chipledhunga.',
    body: 'With majority ownership held by <strong>Anusvara Group</strong>, owned by the Founding Chairman, Pokhara Trade Mall spans six levels with over 500 stores, dining, offices, and QFX Cinemas.',
    pillars: [
      { icon: 'handshake', title: 'Local Ownership', text: 'Initiated by 60+ local Pokhara traders and majority-backed by Anusvara Group.' },
      { icon: 'store', title: 'Retail to Cinema', text: 'Over 500 stores, dining, banks, offices, and QFX Cinemas under one roof.' },
      { icon: 'compass', title: 'Chipledhunga Core', text: 'At Pokhara’s central commercial intersection, 10 minutes from Lakeside.' },
    ],
    primaryLabel: 'Browse Directory', primaryHref: '/shops/directory',
    secondaryLabel: 'Mall Map', secondaryHref: '/mall-map',
    image: '/mall_images/ptm_hero.webp',
    imageAlt: 'Pokhara Trade Mall Exterior',
    imageTag: '',
    imageTitle: 'Pokhara Trade Mall',
    imageLocation: 'Chipledhunga, Pokhara',
    badgeValue: '',
    badgeTitle: '',
    badgeText: '',
    ratingLabel: '',
    ratingValue: '',
    statsEyebrow: '',
    statsHeading: 'By the Numbers',
    stats: [
      { label: 'Investment (NPR)', value: '2B', sub: 'Total Capital Investment' },
      { label: 'Retail Outlets', value: '500+', sub: 'Shops & Offices' },
      { label: 'Levels', value: '6 Floors', sub: 'Retail & Cinema' },
      { label: 'Annual Visitors', value: '1.2M+', sub: 'Locals & Travelers' },
      { label: 'Parking', value: '200+', sub: 'Basement & Surface' },
      { label: 'Established', value: '2015', sub: 'Chipledhunga, Pokhara' },
    ],
  },
});

export interface AboutFounderMessage {
  hidden?: boolean;
  tabLabel: string;
  heading: string;
  message: string;
  author: string;
  authorRole: string;
  authorAffiliation: string;
  image: string;
  imageAlt: string;
}

export const aboutFounderMessageBlock = defineBlock<AboutFounderMessage>({
  key: 'about-founder-message',
  group: 'About page',
  label: "Founder & Chairman's message",
  description: 'Dedicated message section from Founding Chairman Bindu Kumar Thapa.',
  page: '/about#founder-message',
  fields: [
    hide("the founder & chairman's message"),
    tabLabel,
    text('heading', 'Heading'),
    area('message', 'Message (separate paragraphs with a blank line)'),
    text('author', 'Name', { half: true }),
    text('authorRole', 'Title', { half: true }),
    text('authorAffiliation', 'Organization / affiliation'),
    img('image', 'Portrait photo', { preset: 'logo', half: true, help: 'Portrait or square photo in formal attire.' }),
    text('imageAlt', 'Photo description', { half: true }),
  ],
  defaults: {
    tabLabel: "Chairman's Message",
    heading: 'Message from our Founder & Chairman',
    message:
      'When I served as Vice President of the Pokhara Chamber of Commerce & Industry, one shared aspiration stood out among local traders: Pokhara needed a permanent, modern commercial home built by its own business community.\n\nThat vision brought more than sixty local entrepreneurs together, backed by Anusvara Group, to establish Pokhara Trade Mall at Chipledhunga. From the start, our goal was straightforward—to give local businesses a dependable place to grow and to offer residents and visitors a welcoming destination for shopping, dining, and cinema under one roof.\n\nMore than a decade later, welcoming thousands of families, entrepreneurs, and travelers through our doors each day remains our greatest reward. We are grateful to our shareholders, tenants, staff, and the people of Pokhara for their continued trust.',
    author: 'Bindu Kumar Thapa',
    authorRole: 'Founding Chairman, Pokhara Trade Mall',
    authorAffiliation: 'Chairman, Anusvara Group',
    image: '/board_suit_1.svg',
    imageAlt: 'Bindu Kumar Thapa — Founding Chairman, Pokhara Trade Mall',
  },
});

export interface AboutHistory {
  hidden?: boolean; tabLabel: string; eyebrow: string; heading: string; intro: string; milestoneLabel: string;
  events: { year: string; title: string; category: string; image: string; description: string; highlights: string[]; hidden?: boolean }[];
}

export const aboutHistoryBlock = defineBlock<AboutHistory>({
  key: 'about-history',
  group: 'About page',
  label: 'History timeline',
  description: 'The "Journey of Pokhara Trade Mall" timeline. Add a milestone when something big happens.',
  page: '/about#history',
  fields: [
    hide('the whole timeline'), tabLabel,
    text('eyebrow', 'Small red label', { half: true }), text('heading', 'Heading', { half: true }),
    area('intro', 'Intro text'),
    text('milestoneLabel', 'Word shown above each photo title', { half: true }),
    {
      key: 'events', label: 'Milestones (shown in this order)', type: 'list', itemTitle: 'title', itemName: 'milestone',
      itemDefaults: { highlights: [] },
      fields: [
        text('year', 'Year / date', { half: true, placeholder: 'e.g. 2023 – Present' }),
        text('category', 'Tag on the photo', { half: true }),
        text('title', 'Title', { required: true }),
        img('image', 'Photo', { preset: 'cover' }),
        area('description', 'Description'),
        { key: 'highlights', label: 'Key points (ticked list)', type: 'tags', help: 'Press Enter after each point.' },
        { key: 'hidden', label: 'Hide this milestone', type: 'toggle' },
      ],
    },
  ],
  defaults: {
    tabLabel: 'History',
    eyebrow: '',
    heading: 'Our History',
    intro: 'How local merchants built Gandaki Province’s largest shopping complex.',
    milestoneLabel: 'Milestone',
    events: [
      {
        year: '2012 – 2013', title: 'The Vision', category: 'Foundation', image: '/mall_images/IMG_1366.webp',
        description: 'While serving as Vice President of the Pokhara Chamber of Commerce & Industry, Founding Chairman Bindu Kumar Thapa led over 60 local entrepreneurs to establish Pokhara Trade Mall, backed by majority shareholder Anusvara Group.',
        highlights: ['60+ Founding Shareholders', 'Anusvara Group Majority Share', 'Chipledhunga Location'],
      },
      {
        year: '2014', title: 'Construction Begins', category: 'Development', image: '/mall_images/IMG_1364.webp',
        description: 'CE Construction began building the six-level complex with a total investment exceeding NPR 2 Billion (200 Crore), engineered with modern seismic foundations, escalators, and underground parking.',
        highlights: ['NPR 2B Investment', 'CE Construction', 'Six Levels & Basement Parking'],
      },
      {
        year: 'April 2015', title: 'Proven Resilience', category: 'Engineering', image: '/mall_images/IMG_1365.webp',
        description: 'During the 7.8 magnitude Nepal earthquake in April 2015, the structure sustained zero structural damage.',
        highlights: ['Zero Structural Damage', 'Earthquake-Resistant Structure'],
      },
      {
        year: 'October 2015', title: 'Grand Opening', category: 'Inauguration', image: '/mall_images/ptm_hero.webp',
        description: 'Officially inaugurated on October 15, 2015 (2072 BS), opening over 500 retail and commercial spaces in central Pokhara.',
        highlights: ['500+ Commercial Units', 'Gandaki’s Largest Mall'],
      },
      {
        year: '2018 – 2020', title: 'QFX Expansion & Tenant Support', category: 'Growth', image: '/mall_images/IMG_1361.webp',
        description: 'Added QFX Cinemas and a 4th-floor food court, and granted a 50% rent waiver across all shutters during the 2020 pandemic.',
        highlights: ['QFX Multiplex', '50% Pandemic Rent Relief'],
      },
      {
        year: '2023 – Present', title: 'Modernization', category: 'Today', image: '/mall_images/IMG_1360.webp',
        description: 'Under Managing Director Saugat Thapa, PTM continues expanding retail brands, digital wayfinding, and community events.',
        highlights: ['Digital Wayfinding', '10,000+ Daily Visitors'],
      },
    ],
  },
});

export const PRESS_COLORS: Record<string, string> = {
  blue: 'border-blue-500/30 bg-blue-50/40 text-blue-900',
  amber: 'border-amber-500/30 bg-amber-50/40 text-amber-900',
  emerald: 'border-emerald-500/30 bg-emerald-50/40 text-emerald-900',
  purple: 'border-purple-500/30 bg-purple-50/40 text-purple-900',
  red: 'border-red-500/30 bg-red-50/40 text-red-900',
  gray: 'border-gray-500/30 bg-gray-50/40 text-gray-900',
};

export interface AboutMedia {
  hidden?: boolean; tabLabel: string; eyebrow: string; heading: string; intro: string;
  inquiryLabel: string; inquiryHref: string; archiveLabel: string; linkLabel: string;
  mentions: { publisher: string; date: string; headline: string; quote: string; tag: string; color: string; url?: string; hidden?: boolean; showFrom?: string; hideAfter?: string }[];
  kitHidden?: boolean; kitEyebrow: string; kitHeading: string; kitText: string; kitButtonLabel: string; kitButtonHref: string;
}

export const aboutMediaBlock = defineBlock<AboutMedia>({
  key: 'about-media',
  group: 'About page',
  label: 'Press & media',
  description: 'The "In The Headlines" press coverage cards and the media resources banner.',
  page: '/about#media',
  fields: [
    hide('the whole press section'), tabLabel,
    text('eyebrow', 'Small red label', { half: true }), text('heading', 'Heading', { half: true }),
    area('intro', 'Intro text'),
    text('inquiryLabel', 'Media enquiries button text', { half: true }),
    link('inquiryHref', 'Media enquiries button link', { half: true, help: 'e.g. mailto:media@pokharatrademall.com or /contact' }),
    text('archiveLabel', 'Card footer text (left)', { half: true }),
    text('linkLabel', 'Card footer link text (right)', { half: true }),
    {
      key: 'mentions', label: 'Press mentions', type: 'list', itemTitle: 'headline', itemName: 'press mention',
      itemDefaults: { color: 'blue' },
      fields: [
        text('publisher', 'Publisher', { half: true, required: true }),
        text('date', 'Date or type', { half: true, placeholder: 'e.g. October 2015' }),
        text('headline', 'Headline', { required: true }),
        area('quote', 'Quote / summary'),
        text('tag', 'Tag', { half: true }),
        { key: 'color', label: 'Tag colour', type: 'select', half: true, options: Object.keys(PRESS_COLORS).map((c) => ({ value: c, label: c[0].toUpperCase() + c.slice(1) })) },
        link('url', 'Link to the article', { help: 'Optional. When set, the card footer link opens the article.' }),
        ...SCHEDULE_FIELDS,
      ],
    },
    { key: 'kitHidden', label: 'Hide the media resources banner', type: 'toggle' },
    text('kitEyebrow', 'Banner: small label', { half: true }), text('kitHeading', 'Banner: heading', { half: true }),
    area('kitText', 'Banner: text'),
    text('kitButtonLabel', 'Banner button text', { half: true }), link('kitButtonHref', 'Banner button link', { half: true }),
  ],
  defaults: {
    tabLabel: 'Press',
    eyebrow: '',
    heading: 'In the News',
    intro: '',
    inquiryLabel: 'Media Inquiries',
    inquiryHref: 'mailto:media@pokharatrademall.com',
    archiveLabel: '',
    linkLabel: 'Read Article',
    mentions: [
      {
        publisher: 'The Kathmandu Post', date: 'October 2015', tag: 'National Press', color: 'blue',
        headline: 'Pokhara Trade Mall opens for business: 500+ commercial spaces built with Rs 2B investment',
        quote: 'Built by local retail entrepreneurs coming together, Pokhara Trade Mall marks a major leap in Gandaki’s retail infrastructure.',
      },
      {
        publisher: 'New Business Age', date: 'Commercial Feature', tag: 'Business & Economy', color: 'amber',
        headline: 'Pokhara’s Mega Commercial Destination Comes Into Operation at Chipledhunga',
        quote: 'With modern lifts, underground parking, and over 500 shutters, the mall gives Pokhara’s traders a permanent commercial home.',
      },
      {
        publisher: 'Ratopati & Gandaki Khabar', date: 'Community Spotlight', tag: 'Community', color: 'emerald',
        headline: 'Pokhara Trade Mall Leadership Announces 50% Rent Relief to Protect Retail Tenants',
        quote: 'Executive management granted substantial rent concessions so local businesses could weather market challenges.',
      },
      {
        publisher: 'Pokhara City Tourism & Lifestyle Journal', date: 'Travel & Lifestyle', tag: 'Lifestyle', color: 'purple',
        headline: 'The Heartbeat of Chipledhunga: Why PTM is the Go-To Spot for Tourists & Locals Alike',
        quote: 'From Thakali dining and coffee to 4K cinema and fashion boutiques, Pokhara Trade Mall anchors daily life in Chipledhunga.',
      },
    ],
    kitEyebrow: '',
    kitHeading: 'Press & Media Assets',
    kitText: 'Journalists and media representatives can request brand logos, photography, and spokesperson statements.',
    kitButtonLabel: 'Contact PR Desk',
    kitButtonHref: '/contact',
  },
});

export interface AboutLeadership {
  hidden?: boolean; tabLabel: string; eyebrow: string; heading: string; intro: string;
  members: { name: string; role: string; subtitle: string; image: string; bio: string; badges: string[]; hidden?: boolean }[];
  messageHidden?: boolean; messageEyebrow: string; messageHeading: string; messageText: string; messageAuthor: string; messageAuthorTitle: string;
  logo: string; logoCaption: string;
}

export const aboutLeadershipBlock = defineBlock<AboutLeadership>({
  key: 'about-leadership',
  group: 'About page',
  label: 'Board & leadership',
  description: 'Leadership team cards and the message from the Managing Director.',
  page: '/about#leadership',
  fields: [
    hide('the whole leadership section'), tabLabel,
    text('eyebrow', 'Small red label', { half: true }), text('heading', 'Heading', { half: true }),
    area('intro', 'Intro text'),
    {
      key: 'members', label: 'People', type: 'list', itemTitle: 'name', itemName: 'person', itemDefaults: { badges: [], image: '/board_suit_1.svg' },
      fields: [
        text('name', 'Name', { half: true, required: true }), text('role', 'Role (red label on the photo)', { half: true }),
        text('subtitle', 'Subtitle'),
        img('image', 'Photo', { preset: 'logo', help: 'Square photos look best.' }),
        area('bio', 'Short bio'),
        { key: 'badges', label: 'Badges', type: 'tags' },
        { key: 'hidden', label: 'Hide this person', type: 'toggle' },
      ],
    },
    { key: 'messageHidden', label: 'Hide the executive message', type: 'toggle' },
    text('messageEyebrow', 'Message: small label', { half: true }), text('messageHeading', 'Message: heading', { half: true }),
    area('messageText', 'Message text'),
    text('messageAuthor', 'Signed by', { half: true }), text('messageAuthorTitle', 'Their title', { half: true }),
    img('logo', 'Logo beside the message', { preset: 'logo', half: true }), text('logoCaption', 'Caption under the logo', { half: true }),
  ],
  defaults: {
    tabLabel: 'Leadership',
    eyebrow: '',
    heading: 'Leadership',
    intro: '',
    members: [
      {
        name: 'Bindu Kumar Thapa', role: 'Founding Chairman & Senior Advisor', subtitle: 'Chairman, Anusvara Group', image: '/board_suit_1.svg',
        bio: 'Initiated the vision for Pokhara Trade Mall during his tenure as Vice President of the Pokhara Chamber of Commerce & Industry. Majority shareholder through Anusvara Group and former Minister in Gandaki Province.',
        badges: [],
      },
      {
        name: 'Saugat Thapa', role: 'Managing Director', subtitle: 'Executive Leadership & Operations', image: '/board_suit_2.svg',
        bio: 'Leads day-to-day operations, brand onboarding, modernization, and digital visitor experience at Pokhara Trade Mall.',
        badges: [],
      },
      {
        name: 'Minraj Kafle', role: 'Co-Founder & Executive Director', subtitle: 'Commercial Operations', image: '/board_suit_1.svg',
        bio: 'Co-founder guiding retail partnerships, leasing, and commercial operations across all six levels since 2014.',
        badges: [],
      },
      {
        name: 'Board of Directors', role: 'Shareholders & Governance', subtitle: '60+ Local Entrepreneur Partners', image: '/board_suit_2.svg',
        bio: 'Represents the collective of Pokhara business owners whose shared investment built and sustains Pokhara Trade Mall.',
        badges: [],
      },
    ],
    messageEyebrow: '',
    messageHeading: 'Built for Pokhara',
    messageText: 'Pokhara Trade Mall was founded on collective investment and long-term commitment to Pokhara. Our focus remains straightforward: supporting local businesses while giving visitors a clean, welcoming place to shop, dine, and meet.',
    messageAuthor: 'Saugat Thapa',
    messageAuthorTitle: 'Managing Director, Pokhara Trade Mall',
    logo: '/tm_logo_nobg.png',
    logoCaption: 'Chipledhunga, Pokhara · Est. 2015',
  },
});

export interface AboutFeatures {
  hidden?: boolean; tabLabel: string; eyebrow: string; heading: string; intro: string;
  features: { icon: string; title: string; desc: string; hidden?: boolean }[];
  communityHidden?: boolean; communityEyebrow: string; communityHeading: string; communityText: string; communityChips: string[];
  communityImage: string; communityImageAlt: string;
}

export const aboutFeaturesBlock = defineBlock<AboutFeatures>({
  key: 'about-features',
  group: 'About page',
  label: 'Features & community',
  description: 'The infrastructure & amenities cards and the dark "Community & Culture" panel.',
  page: '/about#features',
  fields: [
    hide('the whole features section'), tabLabel,
    text('eyebrow', 'Small red label', { half: true }), text('heading', 'Heading', { half: true }),
    area('intro', 'Intro text'),
    {
      key: 'features', label: 'Feature cards', type: 'list', itemTitle: 'title', itemName: 'feature', itemDefaults: { icon: 'star' },
      fields: [icon('icon'), text('title', 'Title', { half: true, required: true }), area('desc', 'Description'), { key: 'hidden', label: 'Hide this card', type: 'toggle' }],
    },
    { key: 'communityHidden', label: 'Hide the community panel', type: 'toggle' },
    text('communityEyebrow', 'Community: small label', { half: true }), text('communityHeading', 'Community: heading', { half: true }),
    area('communityText', 'Community: text'),
    { key: 'communityChips', label: 'Community: highlight chips', type: 'tags', help: 'Short phrases shown as little pills. Emoji are fine.' },
    img('communityImage', 'Community photo', { preset: 'cover', half: true }), text('communityImageAlt', 'Photo description', { half: true }),
  ],
  defaults: {
    tabLabel: 'Facilities',
    eyebrow: '',
    heading: 'Facilities',
    intro: '',
    features: [
      { icon: 'shield', title: 'Seismic Engineering', desc: 'Built by CE Construction to modern earthquake-resistance standards.' },
      { icon: 'compass', title: 'Lifts & Escalators', desc: 'Dual-way escalators, capsule elevators, and step-free access on every floor.' },
      { icon: 'parking', title: 'On-Site Parking', desc: 'Basement and surface parking for 200+ cars and two-wheelers.' },
      { icon: 'film', title: 'QFX Cinemas', desc: '4K laser projection, Dolby Atmos sound, and recliner seating.' },
      { icon: 'store', title: '500+ Units', desc: 'Retail stores, dining, electronics, beauty, and Nepali craft.' },
      { icon: 'building', title: 'Banks & Offices', desc: 'Commercial bank branches, 24/7 ATMs, and education consultancies.' },
    ],
    communityEyebrow: '',
    communityHeading: 'Community & Culture',
    communityText: 'Pokhara Trade Mall hosts seasonal gatherings for Dashain, Tihar, Holi, and New Year alongside local exhibitions and youth events.',
    communityChips: ['Dashain-Tihar Mahotsav', 'Local Art Exhibitions', 'Energy-Efficient Lighting'],
    communityImage: '/mall_images/IMG_1368.webp',
    communityImageAlt: 'Community Gathering Pokhara Trade Mall',
  },
});

export interface AboutFaq {
  hidden?: boolean; tabLabel: string; eyebrow: string; heading: string; intro: string;
  faqs: { q: string; a: string; hidden?: boolean }[];
}

export const aboutFaqBlock = defineBlock<AboutFaq>({
  key: 'about-faq',
  group: 'About page',
  label: 'Visitor FAQ',
  description: 'Frequently asked questions. The first one opens automatically. Update hours and phone numbers here when they change.',
  page: '/about#faq',
  fields: [
    hide('the FAQ section'), tabLabel,
    text('eyebrow', 'Small red label', { half: true }), text('heading', 'Heading', { half: true }),
    area('intro', 'Intro text'),
    {
      key: 'faqs', label: 'Questions', type: 'list', itemTitle: 'q', itemName: 'FAQ',
      fields: [text('q', 'Question', { required: true }), area('a', 'Answer', { required: true }), { key: 'hidden', label: 'Hide this question', type: 'toggle' }],
    },
  ],
  defaults: {
    tabLabel: 'FAQ',
    eyebrow: '',
    heading: 'Visitor FAQ',
    intro: '',
    faqs: [
      { q: 'What are the operating hours of Pokhara Trade Mall?', a: 'The retail shops and service outlets operate daily from 10:00 AM to 8:00 PM (open until 10:00 PM on weekends and festival seasons). The QFX Cinemas and select 4th-floor dining outlets operate from 7:00 AM to 12:00 AM midnight.' },
      { q: 'Where is Pokhara Trade Mall located?', a: 'Pokhara Trade Mall is located centrally on Chipledhunga Road in the commercial downtown core of Pokhara (Ward 4 / 9), just minutes from Mahendrapul and a short 10-minute drive from Lakeside, Pokhara.' },
      { q: 'How many stores and services are housed in the mall?', a: 'The mall houses over 500 commercial spaces spread across 6 floors, including apparel, footwear, tech gadgets, fine jewelry, beauty salons, banks, abroad study consultancies, game zones, and food courts.' },
      { q: 'How can businesses or brands apply for commercial leasing?', a: 'Prospective tenants and pop-up stall operators can contact our Management & Leasing Office via our Contact page or call our dedicated administration line at +977 61-520000 / +977 9856012345.' },
      { q: 'Are parking facilities available on-site?', a: 'Yes, Pokhara Trade Mall features a secure multi-level underground parking basement with dedicated attendants and 24/7 CCTV surveillance for both motorbikes and cars.' },
    ],
  },
});

export interface Cta { label: string; href: string; icon: string; style: string }

export interface AboutCta {
  hidden?: boolean; eyebrow: string; heading: string; text: string; buttons: Cta[];
}

const BUTTON_STYLES = [
  { value: 'btn-white', label: 'White' },
  { value: 'btn-dark', label: 'Dark' },
  { value: 'btn-primary', label: 'Red' },
  { value: 'btn-secondary', label: 'Outline' },
];

export const aboutCtaBlock = defineBlock<AboutCta>({
  key: 'about-cta',
  group: 'About page',
  label: 'Closing call to action',
  description: 'The red banner at the bottom of the About page.',
  page: '/about',
  fields: [
    hide('the banner'),
    text('eyebrow', 'Small label'), text('heading', 'Heading'), area('text', 'Text'),
    {
      key: 'buttons', label: 'Buttons', type: 'list', itemTitle: 'label', itemName: 'button', max: 4, itemDefaults: { icon: 'store', style: 'btn-dark' },
      fields: [text('label', 'Text', { half: true }), link('href', 'Link', { half: true }), icon('icon'), { key: 'style', label: 'Style', type: 'select', half: true, options: BUTTON_STYLES }],
    },
  ],
  defaults: {
    eyebrow: '',
    heading: 'Visit or Lease With Us',
    text: 'Browse our directory, check the floor map, or get in touch about retail space.',
    buttons: [
      { label: 'Browse Directory', href: '/shops/directory', icon: 'store', style: 'btn-white' },
      { label: 'Leasing & Inquiries', href: '/contact', icon: 'email', style: 'btn-dark' },
      { label: 'View Floor Map', href: '/mall-map', icon: 'compass', style: 'btn-dark' },
    ],
  },
});

/* ============================================================= CONTACT PAGE */

export interface ContactPageContent {
  title: string; subtitle: string; badge: string;
  phoneTitle: string; phoneText: string; emailTitle: string; emailText: string;
  hoursTitle: string;
  formEyebrow: string; formHeading: string; formIntro: string;
  nameLabel: string; namePlaceholder: string; phoneLabel: string; phonePlaceholder: string;
  emailLabel: string; emailPlaceholder: string; topicLabel: string; topics: string[];
  messageLabel: string; messagePlaceholder: string; submitLabel: string; sendingLabel: string;
  successHeading: string; successText: string; againLabel: string;
  locationTitle: string; locationText: string; mapEmbedUrl: string;
}

export const contactPageBlock = defineBlock<ContactPageContent>({
  key: 'contact-page',
  group: 'Contact page',
  label: 'Contact page',
  description: 'Texts, form labels and map on the Contact page. Phone, email and address come from Contact & social; opening hours from Mall timings. Messages sent with the form arrive in the admin Inbox.',
  page: '/contact',
  fields: [
    text('title', 'Page title', { half: true }), text('badge', 'Small badge above the title', { half: true }),
    area('subtitle', 'Header subtitle'),
    text('phoneTitle', 'Phone card: title', { half: true }), text('phoneText', 'Phone card: small text', { half: true, help: 'The number itself comes from Site settings.' }),
    text('emailTitle', 'Email card: title', { half: true }), text('emailText', 'Email card: small text', { half: true, help: 'The address itself comes from Site settings.' }),
    text('hoursTitle', 'Hours card: title'),
    text('formEyebrow', 'Form: small red label', { half: true }), text('formHeading', 'Form: heading', { half: true }),
    area('formIntro', 'Form: intro text'),
    text('nameLabel', 'Name field label', { half: true }), text('namePlaceholder', 'Name field example', { half: true }),
    text('phoneLabel', 'Phone field label', { half: true }), text('phonePlaceholder', 'Phone field example', { half: true }),
    text('emailLabel', 'Email field label', { half: true }), text('emailPlaceholder', 'Email field example', { half: true }),
    text('topicLabel', 'Topic dropdown label'),
    { key: 'topics', label: 'Topic choices', type: 'tags', help: 'Choices in the dropdown. The first one is selected by default. The chosen topic is shown as the subject in the Inbox.' },
    text('messageLabel', 'Message field label', { half: true }), text('messagePlaceholder', 'Message field example', { half: true }),
    text('submitLabel', 'Send button text', { half: true }), text('sendingLabel', 'Send button text while sending', { half: true }),
    text('successHeading', 'Thank-you heading', { half: true }), text('againLabel', '"Send another" button text', { half: true }),
    area('successText', 'Thank-you text'),
    text('locationTitle', 'Location card: title', { help: 'The address line comes from Site settings.' }),
    area('locationText', 'Location card: directions'),
    { key: 'mapEmbedUrl', label: 'Google Maps embed link', type: 'url', help: 'In Google Maps: Share → Embed a map → copy only the address inside src="…".' },
  ],
  defaults: {
    title: 'Contact',
    subtitle: 'Reach Pokhara Trade Mall management, leasing, or visitor support.',
    badge: '',
    phoneTitle: 'Phone', phoneText: 'Customer desk & management',
    emailTitle: 'Email', emailText: 'General questions & feedback',
    hoursTitle: 'Hours',
    formEyebrow: '',
    formHeading: 'Send a Message',
    formIntro: 'We’ll get back to you within 24 hours.',
    nameLabel: 'Your Name *', namePlaceholder: 'e.g. Ramesh Shrestha',
    phoneLabel: 'Phone Number *', phonePlaceholder: '+977 98...',
    emailLabel: 'Email Address *', emailPlaceholder: 'name@example.com',
    topicLabel: 'Inquiry Category',
    topics: ['General Visitor Inquiry', 'Store & Booth Leasing', 'Brand Promotion & Events', 'Press & Media Relations', 'Lost & Found'],
    messageLabel: 'Your Message *', messagePlaceholder: 'Tell us how we can assist you...',
    submitLabel: 'Submit Inquiry', sendingLabel: 'Sending…',
    successHeading: 'Thank You!',
    successText: 'Your inquiry has been submitted successfully. Our team will contact you shortly.',
    againLabel: 'Send Another Inquiry',
    locationTitle: 'Pokhara Trade Mall',
    locationText: "Centrally positioned in Pokhara's bustling retail core, reachable within 10 minutes from Lakeside and walking distance from Mahendrapul.",
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.2289973872224!2d83.98544837548625!3d28.21852027589381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399594589d38bb13%3A0xc3b836473187c4a1!2sPokhara%20Trade%20Mall!5e0!3m2!1sne!2snp!4v1749486065634!5m2!1sne!2snp',
  },
});

/* ============================================================ SERVICES PAGE */

export interface ServiceSection {
  category: string; anchor?: string; tabLabel?: string; eyebrow?: string; heading?: string; intro?: string;
  matchTags?: string[]; hidden?: boolean;
}

export interface ServicesPageContent {
  title: string; subtitle: string; badge: string;
  sections: ServiceSection[];
  emptyText: string; cardLinkLabel: string;
}

export const servicesPageBlock = defineBlock<ServicesPageContent>({
  key: 'services-page',
  group: 'Services page',
  label: 'Header & service sections',
  description: 'One section is shown for every "Services" category in Store categories, filled with the service stores filed under it. A new service category appears here automatically; use this list to give a section its own heading and text.',
  page: '/services',
  fields: [
    text('title', 'Page title', { half: true }), text('badge', 'Small badge above the title', { half: true }),
    area('subtitle', 'Header subtitle'),
    {
      key: 'sections', label: 'Section texts (optional, per category)', type: 'list', itemTitle: 'heading', itemName: 'section text',
      fields: [
        { key: 'category', label: 'Category', type: 'category', sector: 'service', half: true, required: true },
        text('anchor', 'Web address anchor', { half: true, help: 'Optional. e.g. "beauty" makes /services#beauty jump here. Leave empty to use the category code.' }),
        text('tabLabel', 'Tab label', { half: true, help: 'Leave empty to use the category short name.' }),
        text('eyebrow', 'Small red label', { half: true, help: 'Leave empty to use the category subtitle.' }),
        text('heading', 'Heading', { help: 'Leave empty to use the category name.' }),
        area('intro', 'Intro text', { help: 'Leave empty to use the category description.' }),
        { key: 'matchTags', label: 'Also include stores tagged', type: 'tags', help: 'Service stores with any of these tags (or category codes) also show in this section, e.g. "atm".' },
        { key: 'hidden', label: 'Hide this section', type: 'toggle' },
      ],
    },
    text('emptyText', 'Text when a section has no stores yet'),
    text('cardLinkLabel', 'Link text on each store card', { half: true }),
  ],
  defaults: {
    title: 'Services',
    subtitle: 'Banks, salons, study abroad consultancies, gyms, and mall facilities.',
    badge: '',
    sections: [
      { category: 'beauty-wellness', anchor: 'beauty', tabLabel: 'Beauty & Wellness', eyebrow: '', heading: 'Beauty & Wellness', intro: 'Salons, spas, hair styling, and skincare.', matchTags: ['beauty', 'spa', 'salon', 'massage'] },
      { category: 'finance', anchor: 'finance', tabLabel: 'Banks & Finance', eyebrow: '', heading: 'Banks & Financial Services', intro: 'Bank branches, foreign exchange, and 24/7 ATMs.', matchTags: ['bank', 'atm', 'forex', 'loans'] },
      { category: 'education', anchor: 'education', tabLabel: 'Abroad Study', eyebrow: '', heading: 'Abroad Study & Education', intro: 'Education consultancies, IELTS/PTE prep, and visa counseling.', matchTags: ['ielts', 'pte', 'study abroad', 'education'] },
      { category: 'it-tech', anchor: 'it-tech', tabLabel: 'IT & Software', eyebrow: '', heading: 'IT & Software', intro: 'Software development, web engineering, and IT support.', matchTags: ['it', 'software', 'cloud', 'cybersecurity'] },
      { category: 'health-fitness', anchor: 'health-fitness', tabLabel: 'Health & Fitness', eyebrow: '', heading: 'Health & Fitness', intro: 'Gym, strength training, and personal coaching.', matchTags: ['gym', 'fitness', 'crossfit', 'workout'] },
      { category: 'professional', anchor: 'consultancy', tabLabel: 'Consultancies', eyebrow: '', heading: 'Engineering & Consultancies', intro: 'Architecture, engineering, surveying, and advisory.', matchTags: ['consultancy', 'architecture', 'engineering', 'surveying', 'consulting'] },
    ],
    emptyText: 'Businesses coming soon to this section.',
    cardLinkLabel: 'Details',
  },
});

export interface AmenityCard {
  icon: string; title: string; body: string; bullets: { icon: string; text: string }[];
  linkLabel?: string; linkHref?: string; showHotline?: boolean; hotlineLabel?: string; hoursLabel?: string; hours?: string; hidden?: boolean;
}

export interface ServicesAmenities {
  hidden?: boolean; tabLabel: string; anchor: string; eyebrow: string; heading: string; intro: string;
  cards: AmenityCard[];
  ctaHidden?: boolean; ctaEyebrow: string; ctaHeading: string; ctaText: string; ctaButtonLabel: string; ctaButtonHref: string;
  leasingButtonLabel: string; leasingHeading: string; leasingIntro: string; leasingSubmitLabel: string; leasingSuccess: string;
}

export const servicesAmenitiesBlock = defineBlock<ServicesAmenities>({
  key: 'services-amenities',
  group: 'Services page',
  label: 'Guest amenities, parking & leasing',
  description: 'The parking / map / guest assistance cards and the "Get in Touch" banner with its leasing enquiry form (enquiries arrive in the admin Inbox).',
  page: '/services#parking',
  fields: [
    hide('the amenities section'), tabLabel,
    text('anchor', 'Web address anchor', { half: true, help: 'e.g. "parking" makes /services#parking jump here.' }),
    text('eyebrow', 'Small red label', { half: true }), text('heading', 'Heading'),
    area('intro', 'Intro text'),
    {
      key: 'cards', label: 'Amenity cards', type: 'list', itemTitle: 'title', itemName: 'card', max: 6, itemDefaults: { icon: 'info', bullets: [] },
      fields: [
        icon('icon'), text('title', 'Title', { half: true, required: true }), area('body', 'Text'),
        { key: 'bullets', label: 'Bullet points', type: 'list', itemTitle: 'text', itemName: 'bullet', itemDefaults: { icon: 'star' }, fields: [icon('icon'), text('text', 'Text', { half: true })] },
        text('linkLabel', 'Link text (optional)', { half: true }), link('linkHref', 'Link', { half: true }),
        { key: 'showHotline', label: 'Show the mall phone number', type: 'toggle', half: true, help: 'Uses the phone from Site settings.' },
        text('hotlineLabel', 'Phone label', { half: true }),
        text('hoursLabel', 'Hours label (optional)', { half: true }), text('hours', 'Hours', { half: true }),
        { key: 'hidden', label: 'Hide this card', type: 'toggle' },
      ],
    },
    { key: 'ctaHidden', label: 'Hide the "Get in Touch" banner', type: 'toggle' },
    text('ctaEyebrow', 'Banner: small label', { half: true }), text('ctaHeading', 'Banner: heading', { half: true }),
    area('ctaText', 'Banner: text'),
    text('ctaButtonLabel', 'Contact button text', { half: true }), link('ctaButtonHref', 'Contact button link', { half: true }),
    text('leasingButtonLabel', 'Leasing button text', { half: true, help: 'Leave empty to hide the leasing enquiry form.' }),
    text('leasingHeading', 'Leasing form: heading', { half: true }),
    area('leasingIntro', 'Leasing form: intro'),
    text('leasingSubmitLabel', 'Leasing form: send button', { half: true }),
    text('leasingSuccess', 'Leasing form: thank-you text', { half: true }),
  ],
  defaults: {
    tabLabel: 'Parking & Facilities',
    anchor: 'parking',
    eyebrow: '',
    heading: 'Parking & Facilities',
    intro: '',
    cards: [
      {
        icon: 'parking', title: 'Underground Parking',
        body: 'Multi-level secured basement parking with capacity for 200+ four-wheelers and 500+ two-wheelers. Equipped with automated boom barriers and EV charging stations.',
        bullets: [{ icon: 'charging', text: 'Fast EV Charging Bays Available' }, { icon: 'shield', text: '24/7 CCTV & Security Patrol' }],
      },
      {
        icon: 'pin', title: 'Interactive Mall Map',
        body: 'Navigate all 6 levels effortlessly. Locate escalators, elevators, restrooms, ATMs, emergency exits, and specific retail outlets in seconds.',
        bullets: [], linkLabel: 'Launch Interactive Map', linkHref: '/mall-map',
      },
      {
        icon: 'wheelchair', title: 'Guest Assistance',
        body: 'Customer service desk located at the Ground Floor main entrance. Free wheelchair assistance, lost & found registry, baby care nursing rooms, and luggage holding.',
        bullets: [], showHotline: true, hotlineLabel: 'Help Desk Hotline:', hoursLabel: 'Hours:', hours: '10:00 AM - 8:00 PM',
      },
    ],
    ctaEyebrow: '',
    ctaHeading: 'Leasing & Inquiries',
    ctaText: 'Interested in a shop space, kiosk, or event area? Reach out to our management office.',
    ctaButtonLabel: 'Contact Us',
    ctaButtonHref: '/contact',
    leasingButtonLabel: 'Leasing Enquiry',
    leasingHeading: 'Lease a Space at Pokhara Trade Mall',
    leasingIntro: 'Tell us about your business and the space you need. Our leasing team will call you back.',
    leasingSubmitLabel: 'Send Leasing Enquiry',
    leasingSuccess: 'Thank you! Our leasing team will contact you shortly.',
  },
});

/* =========================================================== ENTERTAIN PAGE */

export interface Spotlight {
  hidden?: boolean; showFrom?: string; hideAfter?: string;
  image: string; imageAlt: string; badge: string; location: string; kicker: string; title: string;
  eyebrowIcon: string; eyebrow: string; heading: string; body: string;
  features: { icon: string; title: string; text: string }[];
  hoursLabel: string; hours: string; phoneLabel: string; phone: string;
  primaryLabel: string; primaryHref: string; primaryIcon?: string; secondaryLabel?: string; secondaryHref?: string;
}

/* =========================================================== QFX CINEMAS PAGE */

export interface QfxExperienceFeature {
  icon: string;
  title: string;
  text: string;
}

export interface QfxPageContent {
  title: string;
  subtitle: string;
  badge: string;
  reserveLabel: string;
  nowShowingHeading: string;
  nowShowingSub: string;
  upcomingHeading: string;
  upcomingSub: string;
  phoneLabel: string;
  phone: string;
  locationLabel: string;
  location: string;
  hoursLabel: string;
  hours: string;
  vipHeading: string;
  vipSub: string;
  vipFeatures: QfxExperienceFeature[];
  privateBookingHidden?: boolean;
  privateBookingHeading: string;
  privateBookingText: string;
  privateBookingLabel: string;
  privateBookingHref: string;
  privateBookingPhone: string;
}

export const qfxPageBlock = defineBlock<QfxPageContent>({
  key: 'qfx-page',
  group: 'QFX page',
  label: 'QFX Cinemas page',
  description: 'Header, movie listings intro, multiplex features, and private booking section on the QFX page.',
  page: '/qfx',
  fields: [
    text('title', 'Page title', { half: true }),
    text('badge', 'Header badge', { half: true }),
    area('subtitle', 'Header subtitle'),
    text('reserveLabel', 'Booking CTA button label', { half: true }),
    text('nowShowingHeading', 'Now Showing section title', { half: true }),
    text('nowShowingSub', 'Now Showing subtitle', { half: true }),
    text('upcomingHeading', 'Upcoming section title', { half: true }),
    text('upcomingSub', 'Upcoming subtitle', { half: true }),
    text('phoneLabel', 'Box office phone label', { half: true }),
    text('phone', 'Box office phone number', { half: true }),
    text('locationLabel', 'Location label', { half: true }),
    text('location', 'Location text', { half: true }),
    text('hoursLabel', 'Hours label', { half: true }),
    text('hours', 'Operating hours', { half: true }),
    text('vipHeading', 'Experience section heading', { half: true }),
    text('vipSub', 'Experience section subtitle', { half: true }),
    {
      key: 'vipFeatures',
      label: 'Multiplex highlights',
      type: 'list',
      itemTitle: 'title',
      itemName: 'highlight',
      max: 6,
      itemDefaults: { icon: 'star', title: '', text: '' },
      fields: [icon('icon'), text('title', 'Title', { half: true }), text('text', 'Description')],
    },
    { key: 'privateBookingHidden', label: 'Hide private bookings section', type: 'toggle' },
    text('privateBookingHeading', 'Private bookings heading', { half: true }),
    area('privateBookingText', 'Private bookings description'),
    text('privateBookingLabel', 'Private bookings CTA text', { half: true }),
    link('privateBookingHref', 'Private bookings link', { half: true }),
    text('privateBookingPhone', 'Private bookings phone', { half: true }),
  ],
  defaults: {
    title: 'QFX Cinemas',
    subtitle: '4K laser projection, Dolby Atmos sound, and recliner seating at Pokhara Trade Mall.',
    badge: '',
    reserveLabel: 'Reserve Seats',
    nowShowingHeading: 'Now Showing',
    nowShowingSub: 'Select a movie to book seats on QFX.',
    upcomingHeading: 'Upcoming',
    upcomingSub: 'Coming soon to QFX Cinemas Pokhara Trade Mall.',
    phoneLabel: 'Box Office:',
    phone: '+977 61-525500',
    locationLabel: 'Location:',
    location: 'Pokhara Trade Mall, Chipledhunga',
    hoursLabel: 'Hours:',
    hours: '8:30 AM - 10:30 PM (Daily)',
    vipHeading: 'Inside QFX',
    vipSub: '',
    vipFeatures: [
      {
        icon: 'tv',
        title: '4K RGB Laser Projection',
        text: 'Sharp picture clarity and bright contrast on wall-to-wall screens.',
      },
      {
        icon: 'sound',
        title: 'Dolby Atmos Audio',
        text: '64-channel surround sound across every auditorium.',
      },
      {
        icon: 'couch',
        title: 'VIP Recliners',
        text: 'Power leather recliners with extra legroom.',
      },
      {
        icon: 'cup',
        title: 'Concessions',
        text: 'Fresh popcorn, nachos, snacks, coffee, and cold drinks.',
      },
    ],
    privateBookingHidden: false,
    privateBookingHeading: 'Private Screenings',
    privateBookingText: 'Book an auditorium for corporate events, premieres, or group shows.',
    privateBookingLabel: 'Inquire for Booking',
    privateBookingHref: '/contact',
    privateBookingPhone: '+977 61-525500',
  },
});

export const entertainPageBlock = qfxPageBlock;
export type EntertainPageContent = QfxPageContent;
export interface Spotlight {
  hidden?: boolean; showFrom?: string; hideAfter?: string;
  image: string; imageAlt: string; badge: string; location: string; kicker: string; title: string;
  eyebrowIcon: string; eyebrow: string; heading: string; body: string;
  features: { icon: string; title: string; text: string }[];
  hoursLabel: string; hours: string; phoneLabel: string; phone: string;
  primaryLabel: string; primaryHref: string; primaryIcon?: string; secondaryLabel?: string; secondaryHref?: string;
}

/* ==================================================================== LEGAL */

export interface PrivacyPolicyContent {
  title: string; subtitle: string; badge: string; effectiveLabel: string; lastUpdated: string; company: string;
  sections: { heading: string; body: string; hidden?: boolean }[];
  contactHidden?: boolean; contactHeading: string; contactIntro: string; contactLinkLabel: string; contactLinkHref: string;
}

export const privacyPolicyBlock = defineBlock<PrivacyPolicyContent>({
  key: 'privacy-policy',
  group: 'Legal',
  label: 'Privacy policy',
  description: 'The Privacy Policy page. Sections are numbered automatically in the order listed. Remember to update the effective date when the policy changes.',
  page: '/privacy-policy',
  fields: [
    text('title', 'Page title', { half: true }), text('badge', 'Small badge above the title', { half: true }),
    area('subtitle', 'Header subtitle'),
    text('effectiveLabel', 'Date label', { half: true }),
    { key: 'lastUpdated', label: 'Effective / last updated date', type: 'date', half: true },
    text('company', 'Company name (top right and contact box)'),
    {
      key: 'sections', label: 'Sections', type: 'list', itemTitle: 'heading', itemName: 'section',
      fields: [
        text('heading', 'Heading', { required: true, help: 'Do not type the number; it is added automatically.' }),
        { key: 'body', label: 'Text', type: 'richtext' },
        { key: 'hidden', label: 'Hide this section', type: 'toggle' },
      ],
    },
    { key: 'contactHidden', label: 'Hide the closing "Contact us" section', type: 'toggle' },
    text('contactHeading', 'Contact section: heading', { half: true, help: 'The address, email and phone come from Site settings.' }),
    text('contactLinkLabel', 'Contact section: link text', { half: true }),
    area('contactIntro', 'Contact section: text'),
    link('contactLinkHref', 'Contact section: link'),
  ],
  defaults: {
    title: 'Privacy Policy',
    subtitle: 'How Pokhara Trade Mall handles your personal data.',
    badge: '',
    effectiveLabel: 'Effective Date:',
    lastUpdated: '2026-01-01',
    company: 'Pokhara Trade Mall & Housing Pvt. Ltd.',
    sections: [
      {
        heading: 'Overview & Commitment',
        body: '<p>Pokhara Trade Mall & Housing Pvt. Ltd. (“PTM”, “we”, “our”, or “us”) values your trust and is committed to protecting your personal information. This Privacy Policy outlines our practices regarding data collection, usage, storage, and visitor rights across our official website, customer service desks, and mall premises located at Chipledhunga, Pokhara, Nepal.</p><p>We process personal information in compliance with the <strong>Individual Privacy Act (2075 / 2018)</strong> of Nepal and applicable international data protection principles.</p>',
      },
      {
        heading: 'Information We Collect',
        body: '<p>We collect information that you directly provide to us, as well as technical data generated when you interact with our services:</p><h3>a. Direct Submissions</h3><p class="small">When you submit inquiry forms for retail leasing, event bookings, lost & found assistance, or general feedback, we collect your name, contact phone number, email address, and message details.</p><h3>b. Guest Wi-Fi & Technical Diagnostics</h3><p class="small">When accessing our complimentary guest Wi-Fi within the mall atrium, temporary network identifier logs (such as device MAC address and connection timestamps) may be recorded for network security and bandwidth balancing.</p><h3>c. Website Analytics & Cookies</h3><p class="small">We use standard technical cookies and anonymized website analytics (such as browser type, operating system, and page view duration) to optimize navigation performance and responsiveness across devices.</p>',
      },
      {
        heading: 'How We Use Your Information',
        body: '<p>Your information is used strictly for legitimate operational purposes:</p><ul><li>Processing leasing, promotional sponsorship, and event venue inquiries.</li><li>Responding to visitor support requests, feedback, and customer desk services.</li><li>Maintaining physical safety, emergency preparedness, and building administration.</li><li>Enhancing website directory accessibility and mobile navigation.</li></ul><p class="small"><em>* We never sell, rent, or lease personal visitor information to third-party commercial marketing firms.</em></p>',
      },
      {
        heading: 'Mall CCTV & Public Space Monitoring',
        body: '<p>To safeguard visitors, staff, and store tenants, Pokhara Trade Mall operates 24/7 CCTV surveillance across all common corridors, escalators, atrium walkways, parking basements, and entry gates.</p><p class="small">CCTV recordings are securely stored and routinely overwritten after 30 to 45 days. Access to video logs is strictly limited to authorized security personnel and will only be disclosed to law enforcement authorities in compliance with applicable Nepali law.</p>',
      },
      {
        heading: 'Data Security & Storage',
        body: '<p>We implement electronic and administrative controls to protect submitted data against unauthorized disclosure or loss. Digital communications over our website are encrypted using industry-standard SSL protocols, and internal databases are protected by restricted role-based permissions.</p>',
      },
      {
        heading: 'Your Rights & Inquiries',
        body: '<p>You have the right to request access to the personal data we hold about you, request corrections to inaccurate contact details, or ask for the deletion of previously submitted inquiries where retention is not legally required.</p>',
      },
    ],
    contactHeading: 'Contact Us',
    contactIntro: 'If you have any questions, feedback, or data requests regarding this Privacy Policy, please reach out to our administration office:',
    contactLinkLabel: 'Have a specific inquiry? Contact our team →',
    contactLinkHref: '/contact',
  },
});

export interface ContentPageTexts { loadingText: string; notFoundTitle: string; notFoundText: string; backLabel: string; backHref: string }

export const contentPageBlock = defineBlock<ContentPageTexts>({
  key: 'content-page-texts',
  group: 'Legal',
  label: 'Custom pages: loading & not found',
  description: 'Texts shown on custom pages (/page/…) while loading, or when the address does not match any published page.',
  page: '/page/homepage_intro',
  fields: [
    text('loadingText', 'Loading text'),
    text('notFoundTitle', 'Not found: heading', { half: true }), text('notFoundText', 'Not found: text', { half: true }),
    text('backLabel', 'Not found: button text', { half: true }), link('backHref', 'Not found: button link', { half: true }),
  ],
  defaults: {
    loadingText: 'Loading...',
    notFoundTitle: 'Page not found',
    notFoundText: 'The page you are looking for may have been moved or is no longer available.',
    backLabel: 'Back to Home',
    backHref: '/',
  },
});

// Blocks for this area are registered here; see src/content/blocks/index.ts.
export const pagesBlocks: BlockDef<any>[] = [
  aboutHeroBlock, aboutFounderMessageBlock, aboutHistoryBlock, aboutMediaBlock, aboutLeadershipBlock, aboutFeaturesBlock, aboutFaqBlock, aboutCtaBlock,
  servicesPageBlock, servicesAmenitiesBlock,
  qfxPageBlock, entertainPageBlock,
  contactPageBlock,
  privacyPolicyBlock, contentPageBlock,
];
