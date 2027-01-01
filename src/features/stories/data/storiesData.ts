import type { Story, StoryCollection } from '../types/story.types';

export const COLLECTION_ORDER: StoryCollection[] = [
  'new-discoveries',
  'fantasy-worlds',
  'dark-mysteries',
  'romantic-stories',
  'adventure-beyond',
];

export const COLLECTION_LABELS: Record<
  StoryCollection,
  { title: string; subtitle: string }
> = {
  'new-discoveries': {
    title: 'New Discoveries',
    subtitle: 'Sample premises introducing new voices and settings across Convico.',
  },
  'fantasy-worlds': {
    title: 'Fantasy Worlds',
    subtitle: 'Stolen hours, sleeping dragons, and thresholds hidden in the mist.',
  },
  'dark-mysteries': {
    title: 'Dark Mysteries',
    subtitle: 'Quiet corridors, rain-slicked highways, and alibis that refuse to hold.',
  },
  'romantic-stories': {
    title: 'Romantic Stories',
    subtitle: 'Unsent letters, missed timing, and words lingering past midnight.',
  },
  'adventure-beyond': {
    title: 'Adventure & Beyond',
    subtitle: 'Unmapped flats, ancient gateways, and signals from beyond the horizon.',
  },
};

/**
 * 11 curated sample stories — strictly 1 unique cover illustration per story
 * so no two stories ever reuse the same artwork anywhere on the site.
 */
export const STORIES: Story[] = [
  {
    id: 'story-tomorrow',
    slug: 'the-boy-who-could-steal-tomorrow',
    title: 'Fake Sun',
    primaryGenre: 'fantasy',
    genres: ['fantasy', 'drama'],
    tags: ['Fantasy', 'Drama', 'Time Powers'],
    shortDescription:
      'A clockmaker’s son discovers he can borrow another person’s future — paid for with pieces of his own memory.',
    premise:
      'When Aarav realizes he can pull tomorrow out of someone else’s hands to rewrite a tragedy, he believes he has found a miracle. What he learns too late is that borrowed time always takes payment from his own memories, relationships, and remaining days.',
    openingHook:
      '“I didn’t mean to take his Tuesday. I only needed him to miss the bus. When I woke up, I couldn’t remember my sister’s voice.”',
    setting: 'Rain-soaked rooftop tenements above an aging clockmaking quarter',
    atmosphereNote: 'Amber dusk over wet slate, ticking stillness, heavy moral stakes',
    tone: 'Lyrical · Intimate · Bittersweet',
    coverImage: '/images/stories/fake-sun.webp',
    accentHex: '#E6A15C',
    isHeroFeatured: true,
    isFeatured: true,
    isSamplePrototype: true,
    collectionTags: ['fantasy-worlds', 'new-discoveries'],
    estimatedChapterPreview: 'Sample preview · 3-turn chat',
    characterIds: ['char-aarav'],
    demoAvailable: true,
    sceneContext:
      'It is 11:42 PM. Aarav is sitting on the parapet wall with his father’s stopped watch in his palm. Someone nearby just stopped answering their phone — the exact person whose tomorrow he tried to borrow.',
  },
  {
    id: 'story-dragon',
    slug: 'aakhri-dragon-ka-waris',
    title: 'Aakhri Dragon Ka Waris',
    subtitle: 'The Heir of the Last Dragon',
    languageHint: 'Hinglish / Indian Fantasy',
    primaryGenre: 'fantasy',
    genres: ['fantasy', 'adventure'],
    tags: ['Fantasy', 'Adventure', 'Mythic'],
    shortDescription:
      'An ordinary village boy wakes a storm over the valley when the last dragon’s power answers his heartbeat.',
    premise:
      'In a valley where monsoons arrive late and old elders refuse to speak of the ridge fires, Veer has spent eighteen years trying to stay invisible. The night the sky splits with ember-lit clouds, the forgotten power of the last dragon wakes — and everyone who swore dragons were myths starts looking toward his village.',
    openingHook:
      '“The storm wasn’t thunder, Veer. Thunder doesn’t whisper your name in a language older than the river.”',
    setting: 'Misty basalt ridges and stone-walled lanes of a monsoon valley village',
    atmosphereNote: 'Indigo storm clouds, warm copper embers, mythic wonder',
    tone: 'Epic · Grounded · Awakening',
    coverImage: '/images/stories/aakhri-dragon-ka-waaris.webp',
    accentHex: '#D9824C',
    isFeatured: true,
    isSamplePrototype: true,
    collectionTags: ['fantasy-worlds', 'adventure-beyond'],
    estimatedChapterPreview: 'Sample preview · 3-turn chat',
    characterIds: ['char-veer'],
    demoAvailable: true,
    sceneContext:
      'The monsoon wind just stalled completely over the ridge. Ash floats upward instead of falling. Veer has climbed halfway up the old watch-stone, trembling as a warm pulse answers from inside his chest.',
  },
  {
    id: 'story-darwaza',
    slug: 'maa-darwaza-mat-kholna',
    title: 'Maa, Darwaza Mat Kholna',
    subtitle: 'Mother, Don’t Open the Door',
    languageHint: 'Hinglish / Psychological Horror',
    primaryGenre: 'psychological-horror',
    genres: ['psychological-horror', 'mystery', 'drama'],
    tags: ['Horror', 'Mystery', 'Family'],
    shortDescription:
      'Weeks after his father’s funeral, a boy hears his mother whispering through a locked store-room door — and someone taps back.',
    premise:
      'Nothing in the house looks different after the funeral — except the latch on the back room that his father kept bolted for twenty years, and the fact that his mother now speaks to someone through the cracked wooden door after midnight.',
    openingHook:
      '“Beta, go back to your room. Your father always forgot his keys on Tuesdays. Please don’t turn on the hallway bulb.”',
    setting: 'A quiet older family home during a power-cut night',
    atmosphereNote: 'Terrazzo shadows, rain on louvered glass, pale hallway light',
    tone: 'Claustrophobic · Whispered · Unsettling',
    coverImage: '/images/stories/maa-darwaza-mat-kholna.webp',
    accentHex: '#8FA89B',
    isFeatured: true,
    isSamplePrototype: true,
    collectionTags: ['dark-mysteries'],
    estimatedChapterPreview: 'Sample preview · 3-turn chat',
    characterIds: ['char-kabir', 'char-sunita'],
    demoAvailable: true,
    sceneContext:
      '2:14 AM. The ceiling fan stopped three minutes ago. From down the corridor, a narrow slit of pale yellow light spills beneath the store-room door. Kabir texts you from the top stair, afraid to make a sound.',
  },
  {
    id: 'story-dhaba',
    slug: 'nh-44-dhabe-ka-raaz',
    title: 'Room Service Receipt',
    subtitle: 'The Secret of the NH-44 Highway Dhaba',
    languageHint: 'Hinglish / Highway Crime Thriller',
    primaryGenre: 'crime',
    genres: ['crime', 'thriller', 'mystery'],
    tags: ['Crime', 'Thriller', 'Noir'],
    shortDescription:
      'A midnight drop at a rain-soaked highway dhaba traps a reporter and strangers inside a dangerous silence.',
    premise:
      'Between two darkened toll plazas on National Highway 44, a roadside dhaba stays open for drivers nobody sees arrive. When a man abandons a locked steel tiffin and a blood-stained route log beside the gravel lot, the tea-stall keeper refuses to let anyone call the highway patrol.',
    openingHook:
      '“Sit down, drink your chai slowly, and don’t look at the black sedan idling near the neem tree. They only leave once they think nobody noticed the plate.”',
    setting: 'Rain-slicked roadside dhaba on NH-44 at 1:30 AM',
    atmosphereNote: 'Sodium tungsten bulbs, diesel haze, wet asphalt reflections',
    tone: 'Tense · Sharp · Neo-Noir',
    coverImage: '/images/stories/room-service-receipt.webp',
    accentHex: '#E0A35E',
    isFeatured: true,
    isSamplePrototype: true,
    collectionTags: ['dark-mysteries', 'new-discoveries'],
    estimatedChapterPreview: 'Sample preview · 3-turn chat',
    characterIds: ['char-nisha', 'char-rajesh'],
    demoAvailable: true,
    sceneContext:
      'Light drizzle turns the gravel lot shiny. A dark sedan idles with its parking lights off. Behind the counter, crime-beat reporter Nisha slides a crumpled receipt toward you without raising her eyes.',
  },
  {
    id: 'story-monsoon-letters',
    slug: 'letters-left-at-platform-3',
    title: 'Bolne Se Pehle',
    primaryGenre: 'romance',
    genres: ['romance', 'drama'],
    tags: ['Romance', 'Drama'],
    shortDescription:
      'Two strangers begin replying inside forgotten books left at a rain-soaked heritage café.',
    premise:
      'When Ananya starts leaving unsent messages inside a paperback she never plans to finish, she doesn’t expect a neat handwriting response to appear beneath her margin notes the very next Friday.',
    openingHook:
      '“If you’re the person underlining every sentence about leaving the city — stay for one more coffee.”',
    setting: 'A heritage lane café glowing under monsoon evening streetlights',
    atmosphereNote: 'Wet cobblestones, warm window reflections, quiet longing',
    tone: 'Tender · Nostalgic · Wistful',
    coverImage: '/images/stories/bolne-se-pehle.webp',
    accentHex: '#D98E97',
    isFeatured: true,
    isSamplePrototype: true,
    collectionTags: ['romantic-stories', 'new-discoveries'],
    estimatedChapterPreview: 'Sample preview · 3-turn chat',
    characterIds: ['char-ananya'],
    demoAvailable: true,
    sceneContext:
      'Rain drums against the café glass as a folded bookmark slips out of chapter four.',
  },
  {
    id: 'story-echoes-sector-four',
    slug: 'signal-from-sector-four',
    title: 'Aakhri Signal',
    primaryGenre: 'sci-fi',
    genres: ['sci-fi', 'thriller'],
    tags: ['Sci-Fi', 'Thriller'],
    shortDescription:
      'A night-shift relay engineer receives a voice message recorded by herself tomorrow morning.',
    premise:
      'Locked inside an aging atmospheric relay bunker during a blackout, Ira decodes a repeating audio packet sent over an offline frequency — carrying a warning she has not lived yet.',
    openingHook:
      '“Do not open the inner hatch at 04:15. I’m recording this because I did.”',
    setting: 'A subterranean communication station during a storm',
    atmosphereNote: 'Concrete corridors, low static hum, pale console light',
    tone: 'Sparse · Tense · Speculative',
    coverImage: '/images/stories/aakhri-signal.webp',
    accentHex: '#7D9DD1',
    isFeatured: true,
    isSamplePrototype: true,
    collectionTags: ['adventure-beyond', 'new-discoveries'],
    estimatedChapterPreview: 'Sample preview · 3-turn chat',
    characterIds: ['char-ira'],
    demoAvailable: true,
    sceneContext:
      'A dead console blinks once in the corner of the concrete hall.',
  },
  {
    id: 'story-glass-alibi',
    slug: 'the-glass-alibi',
    title: 'Saat Tasveerein',
    primaryGenre: 'mystery',
    genres: ['mystery', 'thriller'],
    tags: ['Mystery', 'Investigation'],
    shortDescription:
      'A photograph developed twenty years late places every witness in the wrong room.',
    premise:
      'An archivist hired to catalog a late architect’s private study uncovers a brass key and a single negative print that contradicts every sworn statement made to police two decades ago.',
    openingHook:
      '“The clock on the wall behind them says 9:12. Their signed alibi says they were three hours away.”',
    setting: 'A high-rise wooden study overlooking a midnight city in the rain',
    atmosphereNote: 'Brass lamp glow, vintage monochrome prints, shadows',
    tone: 'Composed · Cerebral · Methodical',
    coverImage: '/images/stories/saat-tasveerein.webp',
    accentHex: '#6F99A8',
    isFeatured: false,
    isSamplePrototype: true,
    collectionTags: ['dark-mysteries', 'new-discoveries'],
    estimatedChapterPreview: 'Sample concept · App preview',
    characterIds: [],
    demoAvailable: false,
    sceneContext:
      'One photograph sits face down beside a cold teacup and an unlabelled brass key.',
  },
  {
    id: 'story-salt-compass',
    slug: 'the-salt-line-expedition',
    title: 'The Glass Planet',
    primaryGenre: 'adventure',
    genres: ['adventure', 'mystery'],
    tags: ['Adventure', 'Expedition'],
    shortDescription:
      'A missing journal leads two estranged siblings across shifting coastal flats before tidefall.',
    premise:
      'No official survey ever acknowledged the stone marker mentioned in their grandfather’s final sketch. With four nights before the seasonal flood covers the flats, the siblings must decide whether to trust an unfinished map.',
    openingHook:
      '“The compass isn’t broken. It’s pointing straight under the dry lake bed.”',
    setting: 'Wind-scoured twilight salt flats and abandoned watchtowers',
    atmosphereNote: 'Silver mist, dusk horizon, restless wind',
    tone: 'Brisk · Sweeping · Driven',
    coverImage: '/images/stories/glass-planet-explorers.webp',
    accentHex: '#E0925C',
    isFeatured: false,
    isSamplePrototype: true,
    collectionTags: ['adventure-beyond', 'new-discoveries'],
    estimatedChapterPreview: 'Sample concept · App preview',
    characterIds: [],
    demoAvailable: false,
    sceneContext:
      'Faint lanterns mark the edge of the flats while dusk turns dark above the ridge.',
  },
  {
    id: 'story-seventh-gate',
    slug: 'lanterns-of-the-seventh-gate',
    title: 'Aaine Ki Riyasat',
    primaryGenre: 'fantasy',
    genres: ['fantasy', 'adventure'],
    tags: ['Fantasy', 'Adventure'],
    shortDescription:
      'Once every monsoon, an arched doorway opens in the fog — and never leads back to the same year.',
    premise:
      'Tasked with guarding a forgotten stone passage above the valley, young courier Dev realizes the latest lantern left beside the arch carries his missing brother’s mark.',
    openingHook:
      '“Do not step through while the lantern is warm. Wait until the fog stops moving.”',
    setting: 'A shadowed hall of stone archways opening into mist',
    atmosphereNote: 'Warm ember glow, cool fog, quiet wonder',
    tone: 'Mythic · Quiet · Mysterious',
    coverImage: '/images/stories/aaine-ki-riyasat.webp',
    accentHex: '#E6A15C',
    isFeatured: false,
    isSamplePrototype: true,
    collectionTags: ['fantasy-worlds', 'adventure-beyond'],
    estimatedChapterPreview: 'Sample concept · App preview',
    characterIds: [],
    demoAvailable: false,
    sceneContext:
      'Three distant archways flicker dimly through rising evening mist.',
  },
  {
    id: 'story-overpass-exit-9',
    slug: 'overpass-exit-9',
    title: 'Chaar Minute Ka Gap',
    primaryGenre: 'thriller',
    genres: ['thriller', 'crime'],
    tags: ['Thriller', 'Noir'],
    shortDescription:
      'A stolen dashcam card traded under a rainy overpass implicates someone inside the precinct.',
    premise:
      'When a junior traffic analyst finds her own license plate clipped into an unsolved hit-and-run folder, she arranges a silent midnight exchange beneath Exit 9.',
    openingHook:
      '“Bring the original card. If I see brake lights behind you on the ramp, walk straight home.”',
    setting: 'Rain-slicked concrete overpass stairwell at midnight',
    atmosphereNote: 'Sodium glare, fog, wet concrete shadows',
    tone: 'Tight · Sparse · Urgent',
    coverImage: '/images/stories/chaar-minute-ka-gap.webp',
    accentHex: '#C97B63',
    isFeatured: false,
    isSamplePrototype: true,
    collectionTags: ['dark-mysteries'],
    estimatedChapterPreview: 'Sample concept · App preview',
    characterIds: [],
    demoAvailable: false,
    sceneContext:
      'A solitary amber lamp hums above the empty stairwell landing.',
  },
  {
    id: 'story-two-chairs',
    slug: 'two-chairs-by-the-window',
    title: 'Memory Ka Backup',
    primaryGenre: 'drama',
    genres: ['drama', 'romance'],
    tags: ['Drama', 'Family'],
    shortDescription:
      'After ten years apart, two people meet in their childhood kitchen to divide one final house.',
    premise:
      'Neither wants the apartment. Both know selling it means finally admitting what happened the night they stopped speaking.',
    openingHook:
      '“Tea’s already cold. Read the second envelope before you sign anything.”',
    setting: 'A quiet apartment kitchen by a rain-streaked dusk window',
    atmosphereNote: 'Single pendant lamp, silence, unspoken grievance',
    tone: 'Grounded · Sharp · Emotional',
    coverImage: '/images/stories/memory-ka-backup.webp',
    accentHex: '#C9A96E',
    isFeatured: false,
    isSamplePrototype: true,
    collectionTags: ['romantic-stories'],
    estimatedChapterPreview: 'Sample concept · App preview',
    characterIds: [],
    demoAvailable: false,
    sceneContext:
      'Two untouched teacups sit between folded property papers.',
  },
  {
    id: 'story-glitch-2029',
    slug: 'glitch-in-2029',
    title: 'Glitch in 2029',
    languageHint: 'Hinglish / Cyberpunk Thriller',
    primaryGenre: 'sci-fi',
    genres: ['sci-fi', 'thriller'],
    tags: ['Sci-Fi', 'Thriller', 'Cyberpunk'],
    shortDescription:
      'When every street display in the city freezes on your ID number for 90 seconds, staying invisible stops being an option.',
    premise:
      'A late-night neon corridor glitch exposes a hidden ledger tied to your building access card. Every choice decides who you trust before the reboot timer hits zero.',
    openingHook:
      '“Don’t swipe your metro card again. The cameras already logged you two blocks ahead of yourself.”',
    setting: 'Rain-lit cyber district running on unstable night grids',
    atmosphereNote: 'Electric cyan haze, wet glass reflections, ticking reboots',
    tone: 'Fast · Electric · Paranoid',
    coverImage: '/images/stories/glitch-in-2029.webp',
    accentHex: '#7D9DD1',
    isFeatured: true,
    isSamplePrototype: false,
    collectionTags: ['adventure-beyond', 'new-discoveries'],
    estimatedChapterPreview: 'Full story in Android app',
    characterIds: [],
    demoAvailable: false,
    sceneContext: 'Every billboard down the avenue flickers your face for one second.',
  },
  {
    id: 'story-missing-floor',
    slug: 'the-missing-floor',
    title: 'The Missing Floor',
    languageHint: 'Hinglish / Psychological Horror',
    primaryGenre: 'psychological-horror',
    genres: ['psychological-horror', 'mystery'],
    tags: ['Horror', 'Mystery'],
    shortDescription:
      'The elevator skips floor 13 — until your keycard starts lighting up a button that was never built.',
    premise:
      'Midnight security logs show the service lift stopping between floors for exactly four minutes every night. Tonight, it opens right as you step inside.',
    openingHook:
      '“Step off slowly. If the chime rings twice before the doors close, do not look at the lobby mirror.”',
    setting: 'An aging high-rise tower after the power shifts to backup',
    atmosphereNote: 'Fluorescent hum, concrete stillness, slow dread',
    tone: 'Claustrophobic · Eerie · Sharp',
    coverImage: '/images/stories/the-missing-floor.webp',
    accentHex: '#8FA89B',
    isFeatured: false,
    isSamplePrototype: false,
    collectionTags: ['dark-mysteries'],
    estimatedChapterPreview: 'Full story in Android app',
    characterIds: [],
    demoAvailable: false,
    sceneContext: 'The brass indicator stalls between 12 and 14 with a soft click.',
  },
  {
    id: 'story-shaadi-plus-one',
    slug: 'shaadi-ka-plus-one',
    title: 'Shaadi Ka Plus One',
    languageHint: 'Hinglish / Rom-Com',
    primaryGenre: 'romance',
    genres: ['romance', 'drama'],
    tags: ['Romance', 'Drama'],
    shortDescription:
      'One fake wedding date was supposed to survive a single weekend — until your families started planning the next.',
    premise:
      'Between sangeet rumors, nosy cousins, and a quiet rooftop pact, pretending not to care becomes the hardest part of the trip.',
    openingHook:
      '“Just smile like we met in Goa and don’t let my bua ask how long we’ve been together.”',
    setting: 'Marigold courtyards and fairy-lit terraces of a destination wedding',
    atmosphereNote: 'Warm amber lights, playful banter, rising chemistry',
    tone: 'Playful · Warm · Witty',
    coverImage: '/images/stories/shaadi-ka-plus-one.webp',
    accentHex: '#D98E97',
    isFeatured: false,
    isSamplePrototype: false,
    collectionTags: ['romantic-stories', 'new-discoveries'],
    estimatedChapterPreview: 'Full story in Android app',
    characterIds: [],
    demoAvailable: false,
    sceneContext: 'The DJ pauses for a toast and everyone turns toward your table.',
  },
  {
    id: 'story-cloud-colony-27',
    slug: 'cloud-colony-27',
    title: 'Cloud Colony 27',
    languageHint: 'English / Sci-Fi Adventure',
    primaryGenre: 'sci-fi',
    genres: ['sci-fi', 'adventure'],
    tags: ['Sci-Fi', 'Adventure'],
    shortDescription:
      'High above a drowned horizon, Colony 27 loses radio contact with the sky-harbor right as the storm hits.',
    premise:
      'With docking bays sealed and reserve batteries draining, you must choose which tether stays powered and whose signal reaches safety.',
    openingHook:
      '“Look past the storm deck — the relay beacon isn’t drifting. Someone pulled it off course.”',
    setting: 'Floating steel terraces anchored above permanent thunderclouds',
    atmosphereNote: 'Storm blues, sodium beacon glare, high-altitude tension',
    tone: 'Sweeping · High-Stakes · Crisp',
    coverImage: '/images/stories/cloud-colony-27.webp',
    accentHex: '#6F88B8',
    isFeatured: false,
    isSamplePrototype: false,
    collectionTags: ['adventure-beyond'],
    estimatedChapterPreview: 'Full story in Android app',
    characterIds: [],
    demoAvailable: false,
    sceneContext: 'Alarms dim to emergency amber along the upper wind-bridge.',
  },
  {
    id: 'story-shaadi-dushman-se',
    slug: 'shaadi-dushman-se',
    title: 'Shaadi Dushman Se',
    languageHint: 'Hinglish / Royal Romance',
    primaryGenre: 'romance',
    genres: ['romance', 'fantasy'],
    tags: ['Romance', 'Fantasy', 'Rivals'],
    shortDescription:
      'A truce marriage between rival houses turns dangerous when both sides discover the same hidden pact.',
    premise:
      'Trapped in a palace of whispered alliances, neither of you trusts the other — yet leaving the castle means losing everything you swore to guard.',
    openingHook:
      '“Keep your voice low on the balcony. Half the courtyard thinks this ring means peace.”',
    setting: 'Rain-swept marble palace ballroom and candlelit corridors',
    atmosphereNote: 'Royal crimson, rain on arches, sharp slow-burn tension',
    tone: 'Dramatic · Charged · Intense',
    coverImage: '/images/stories/shaadi-dushman-se.webp',
    accentHex: '#C97B84',
    isFeatured: false,
    isSamplePrototype: false,
    collectionTags: ['romantic-stories', 'fantasy-worlds'],
    estimatedChapterPreview: 'Full story in Android app',
    characterIds: [],
    demoAvailable: false,
    sceneContext: 'Thunder rolls over the palace dome as a sealed letter hits the table.',
  },
  {
    id: 'story-crash-island',
    slug: 'crash-island-ka-gaddar',
    title: 'Crash Island Ka Gaddar',
    languageHint: 'Hinglish / Survival Thriller',
    primaryGenre: 'adventure',
    genres: ['adventure', 'thriller'],
    tags: ['Adventure', 'Thriller', 'Survival'],
    shortDescription:
      'After the emergency landing, the radio disappears from the wreckage — and everyone swears they never touched it.',
    premise:
      'Only four days of fresh water remain on the ridge. Uncover who disabled the beacon before the tide swallows the beach camp.',
    openingHook:
      '“Stop blaming the storm. The transmitter wire wasn’t torn — it was cut cleanly.”',
    setting: 'Storm-lashed tropical shoreline and dense volcanic cliffs',
    atmosphereNote: 'Salt mist, campfire shadows, rising paranoia',
    tone: 'Urgent · Raw · Suspenseful',
    coverImage: '/images/stories/crash-island-ka-gaddar.webp',
    accentHex: '#D9824C',
    isFeatured: false,
    isSamplePrototype: false,
    collectionTags: ['adventure-beyond', 'dark-mysteries'],
    estimatedChapterPreview: 'Full story in Android app',
    characterIds: [],
    demoAvailable: false,
    sceneContext: 'Two footprints lead away from the cracked fuselage toward the trees.',
  },
  {
    id: 'story-do-signature',
    slug: 'do-signature',
    title: 'Do Signature',
    languageHint: 'Hinglish / Crime Noir',
    primaryGenre: 'crime',
    genres: ['crime', 'mystery'],
    tags: ['Crime', 'Mystery', 'Noir'],
    shortDescription:
      'One forged signature cleared a twenty-crore transfer — and somehow matched your handwriting stroke for stroke.',
    premise:
      'Inside a silent midnight office, two identical files point in opposite directions. Corner the culprit before morning auditors arrive.',
    openingHook:
      '“Put the folder back. The ink on page three wasn’t dry when the night guard clocked out.”',
    setting: 'Glass-walled corporate floor bathed in midnight city glare',
    atmosphereNote: 'Cold blue light, crisp paper trails, quiet betrayal',
    tone: 'Sharp · Calculated · Noir',
    coverImage: '/images/stories/do-signature.webp',
    accentHex: '#D19A5A',
    isFeatured: false,
    isSamplePrototype: false,
    collectionTags: ['dark-mysteries'],
    estimatedChapterPreview: 'Full story in Android app',
    characterIds: [],
    demoAvailable: false,
    sceneContext: 'A single red stamp sits beside two conflicting approval slips.',
  },
];

export function getHeroFeaturedStory(): Story {
  return STORIES.find((s) => s.isHeroFeatured) ?? STORIES[0];
}

export function getStoryBySlug(slug: string): Story | undefined {
  return STORIES.find((s) => s.slug === slug);
}

export function getStoryById(id: string): Story | undefined {
  return STORIES.find((s) => s.id === id);
}

export function getStoriesByGenre(genreSlug: string): Story[] {
  return STORIES.filter((s) => s.genres.includes(genreSlug as Story['primaryGenre']));
}

export function getFeaturedStories(): Story[] {
  return STORIES.filter((s) => s.isFeatured);
}

export function getStoriesByCollection(collection: StoryCollection): Story[] {
  return STORIES.filter((s) => s.collectionTags.includes(collection));
}

export function getPlayableStories(): Story[] {
  return STORIES.filter((s) => s.demoAvailable);
}
