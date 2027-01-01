import type { Genre } from '../types/story.types';

export const GENRES: Genre[] = [
  {
    slug: 'fantasy',
    name: 'Fantasy',
    tagline: 'Worlds that bend the rules of waking life.',
    experiencePrompt: 'What would you sacrifice for one more tomorrow?',
    description:
      'Step into realities threaded with stolen hours, forgotten bloodlines, and quiet powers that always demand a price.',
    accentHex: '#D9824C',
    surfaceTint: 'from-[#2A1C16] via-[#141115] to-[#0D0D12]',
    borderTint: 'border-[#D9824C]/30',
    moodKeywords: ['Time powers', 'Ancient myths', 'Hidden worlds'],
    featuredImage: '/images/stories/aaine-ki-riyasat.webp',
  },
  {
    slug: 'romance',
    name: 'Romance',
    tagline: 'Unspoken words lingering after the rain.',
    experiencePrompt: 'Would you answer a letter meant for someone else?',
    description:
      'Intimate conversations shaped by hesitation, distance, late-evening streets, and the things people almost say aloud.',
    accentHex: '#C97B84',
    surfaceTint: 'from-[#2A171C] via-[#151014] to-[#0D0D12]',
    borderTint: 'border-[#C97B84]/30',
    moodKeywords: ['Missed timing', 'Slow tension', 'Memory'],
    featuredImage: '/images/stories/bolne-se-pehle.webp',
  },
  {
    slug: 'drama',
    name: 'Drama',
    tagline: 'Ordinary rooms carrying impossible weight.',
    experiencePrompt: 'How do you keep a secret from the person you love?',
    description:
      'Grounded, emotionally taut narratives about family loyalties, quiet betrayals, and the fragile truths that change a life overnight.',
    accentHex: '#C4A265',
    surfaceTint: 'from-[#241E14] via-[#131215] to-[#0D0D12]',
    borderTint: 'border-[#C4A265]/30',
    moodKeywords: ['Family secrets', 'Dilemmas', 'Character depth'],
    featuredImage: '/images/stories/memory-ka-backup.webp',
  },
  {
    slug: 'psychological-horror',
    name: 'Horror',
    tagline: 'When home stops feeling like somewhere safe.',
    experiencePrompt: 'Why is the door locked from the inside?',
    description:
      'Slow-burning dread rooted in memory, silence, grief, and the unsettling suspicion that something familiar is not quite right.',
    accentHex: '#8C9B8E',
    surfaceTint: 'from-[#161E19] via-[#101314] to-[#0B0C0E]',
    borderTint: 'border-[#8C9B8E]/30',
    moodKeywords: ['Slow dread', 'Haunted spaces', 'Unreliable calm'],
    featuredImage: '/images/stories/maa-darwaza-mat-kholna.webp',
  },
  {
    slug: 'crime',
    name: 'Crime',
    tagline: 'Every witness remembers a slightly different night.',
    experiencePrompt: 'Who walked away before the headlights faded?',
    description:
      'Highway disappearances, reluctant witnesses, and buried evidence waiting inside towns that prefer not to ask questions.',
    accentHex: '#D19A5A',
    surfaceTint: 'from-[#261D13] via-[#121216] to-[#0B0C10]',
    borderTint: 'border-[#D19A5A]/30',
    moodKeywords: ['Noir', 'Highway cases', 'Alibis'],
    featuredImage: '/images/stories/do-signature.webp',
  },
  {
    slug: 'mystery',
    name: 'Mystery',
    tagline: 'Clues tucked inside ordinary conversations.',
    experiencePrompt: 'Which detail did everyone else overlook?',
    description:
      'Layered puzzles unfolded piece by piece through locked drawers, conflicting statements, and notes left behind without a signature.',
    accentHex: '#6F99A8',
    surfaceTint: 'from-[#132127] via-[#101318] to-[#0B0C11]',
    borderTint: 'border-[#6F99A8]/30',
    moodKeywords: ['Locked rooms', 'Missing files', 'Quiet intrigue'],
    featuredImage: '/images/stories/saat-tasveerein.webp',
  },
  {
    slug: 'thriller',
    name: 'Thriller',
    tagline: 'A single wrong reply changes who holds the leverage.',
    experiencePrompt: 'Do you trust the stranger who called you first?',
    description:
      'Taut midnight exchanges where every pause carries tension, motives stay hidden, and time quietly runs out.',
    accentHex: '#B86E58',
    surfaceTint: 'from-[#261714] via-[#131116] to-[#0C0C10]',
    borderTint: 'border-[#B86E58]/30',
    moodKeywords: ['Midnight calls', 'High tension', 'Deception'],
    featuredImage: '/images/stories/chaar-minute-ka-gap.webp',
  },
  {
    slug: 'adventure',
    name: 'Adventure',
    tagline: 'Beyond the ridge lies what the maps left blank.',
    experiencePrompt: 'Are you ready to follow the storm instead of running?',
    description:
      'Expansive journeys across forgotten valleys, monsoon ridges, and ancient ruins carried by reluctant heroes discovering their strength.',
    accentHex: '#C97A4A',
    surfaceTint: 'from-[#261914] via-[#131419] to-[#0C0D12]',
    borderTint: 'border-[#C97A4A]/30',
    moodKeywords: ['Journeys', 'Ancient lineages', 'Discovery'],
    featuredImage: '/images/stories/glass-planet-explorers.webp',
  },
  {
    slug: 'sci-fi',
    name: 'Sci-Fi',
    tagline: 'Tomorrow arrives quietly, usually on the late train.',
    experiencePrompt: 'What happens when a signal comes from yesterday?',
    description:
      'Speculative worlds grounded in human emotion — impossible stations, quiet anomalies, and questions that echo beyond the present.',
    accentHex: '#6F88B8',
    surfaceTint: 'from-[#141A29] via-[#101218] to-[#0B0C11]',
    borderTint: 'border-[#6F88B8]/30',
    moodKeywords: ['Speculative', 'Late signals', 'Unknown futures'],
    featuredImage: '/images/stories/fake-sun.webp',
  },
];

export function getGenreBySlug(slug: string): Genre | undefined {
  return GENRES.find((genre) => genre.slug === slug);
}
