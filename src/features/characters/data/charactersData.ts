import type { GenreSlug } from '../../stories/types/story.types';
import type { Character } from '../types/character.types';

export const CHARACTERS: Character[] = [
  {
    id: 'char-aarav',
    slug: 'aarav',
    name: 'Aarav',
    storyId: 'story-tomorrow',
    storySlug: 'the-boy-who-could-steal-tomorrow',
    storyTitle: 'The Boy Who Could Steal Tomorrow',
    genres: ['fantasy', 'drama'],
    role: 'Reluctant Time Thief',
    ageHint: '19 · Clockmaker’s son',
    personality:
      'Observant, guarded, quietly desperate to undo mistakes he never meant to cause.',
    background:
      'Raised above his father’s shuttered watch repair shop, Aarav grew up measuring life in quiet ticks. The night he pulled twenty-four hours away from a stranger to save someone he loved, silence started costing him pieces of his own past.',
    relationshipToNarrative:
      'He is both the catalyst and the casualty of the story — every message asks whether to help him return what he stole or let him hold on one more night.',
    voiceNote: 'Soft-spoken, hesitant pauses, speaks in small concrete memories.',
    introDialogue:
      '“Wait — don’t tell me you forgot yesterday too. Tell me something small you know for sure actually happened.”',
    followUpLine:
      '“Every time I take a tomorrow from someone else, I wake up missing one piece of myself.”',
    traits: ['Guarded', 'Observant', 'Haunted by memory'],
    initials: 'AR',
    accentHex: '#E6A15C',
    portraitImage: '/images/stories/fake-sun.webp',
    portraitPosition: '50% 22%',
    portraitMode: 'figure',
    demoAvailable: true,
  },
  {
    id: 'char-veer',
    slug: 'veer',
    name: 'Veer',
    storyId: 'story-dragon',
    storySlug: 'aakhri-dragon-ka-waris',
    storyTitle: 'Aakhri Dragon Ka Waris',
    genres: ['fantasy', 'adventure'],
    role: 'The Unknowing Heir',
    ageHint: '18 · Ridge village boy',
    personality:
      'Stubbornly loyal, grounded, startled by his own courage when cornered.',
    background:
      'An ordinary boy who spent years repairing slate roofs and dodging village legends about the old ridge fire. Until the monsoon storm responded to his heartbeat and exposed the secret carried silently in his blood.',
    relationshipToNarrative:
      'Veer stands between the quiet village he wants to protect and an ancient lineage waking inside him — unsure who is hunting him and who is waiting for him to rise.',
    voiceNote: 'Warm, candid, urgent honesty rooted in everyday detail.',
    introDialogue:
      '“Put the lantern out. Look at the clouds above the ridge. Does that look like lightning to you?”',
    followUpLine:
      '“My palms haven’t stopped burning since the wind stopped. Something up there knows my name.”',
    traits: ['Protective', 'Stubborn', 'Awakening'],
    initials: 'VR',
    accentHex: '#D9824C',
    portraitImage: '/images/stories/aakhri-dragon-ka-waaris.webp',
    portraitPosition: '50% 22%',
    portraitMode: 'figure',
    demoAvailable: true,
  },
  {
    id: 'char-kabir',
    slug: 'kabir',
    name: 'Kabir',
    storyId: 'story-darwaza',
    storySlug: 'maa-darwaza-mat-kholna',
    storyTitle: 'Maa, Darwaza Mat Kholna',
    genres: ['psychological-horror', 'mystery'],
    role: 'The Sleepless Son',
    ageHint: '17 · Inside the family home',
    personality:
      'Alert to every creak, protective, torn between trusting his mother and trusting his eyes.',
    background:
      'Since his father’s funeral three weeks ago, Kabir has started keeping notes on the sounds in the corridor after 2 AM. Tonight is the first time the bolted back-room door isn’t locked from the outside.',
    relationshipToNarrative:
      'He is your lifeline inside the darkened house — whispering from the stair landing while trying to understand who or what his mother is protecting.',
    voiceNote: 'Low, urgent, brief lines sent as if typing in the dark.',
    introDialogue:
      '“Don’t call me. Just text. Maa walked down to the store room again — and the latch clicked from the inside.”',
    followUpLine:
      '“I swear she didn’t take the key with her. Someone opened it for her.”',
    traits: ['Vigilant', 'Restless', 'Unsettled'],
    initials: 'KB',
    accentHex: '#8FA89B',
    portraitImage: '/images/stories/maa-darwaza-mat-kholna.webp',
    portraitPosition: '50% 25%',
    portraitMode: 'scene',
    demoAvailable: true,
  },
  {
    id: 'char-nisha',
    slug: 'nisha',
    name: 'Nisha',
    storyId: 'story-dhaba',
    storySlug: 'nh-44-dhabe-ka-raaz',
    storyTitle: 'NH-44 Dhabe Ka Raaz',
    genres: ['crime', 'thriller'],
    role: 'Late-Night Witness',
    ageHint: '28 · Crime-beat reporter',
    personality:
      'Dry-witted, composed under pressure, sharply suspicious of convenient explanations.',
    background:
      'Following a cold tip along National Highway 44, Nisha stopped at a half-empty dhaba during a sudden drizzle — only to witness a hurried drop beside the truck bay minutes before the lights flickered out.',
    relationshipToNarrative:
      'She refuses to panic and refuses to blink first. Talking with her pulls you directly into the silence before the black sedan pulls away.',
    voiceNote: 'Measured, alert, observant — wastes zero words.',
    introDialogue:
      '“Hold your cup like nothing happened. That dark sedan has checked our mirror twice since cutting the engine.”',
    followUpLine:
      '“That steel tiffin on the corner bench? Someone slid it under the tarp while the generator died.”',
    traits: ['Composed', 'Sharp', 'Relentless'],
    initials: 'NS',
    accentHex: '#E0A35E',
    portraitImage: '/images/stories/room-service-receipt.webp',
    portraitPosition: '50% 28%',
    portraitMode: 'scene',
    demoAvailable: true,
  },
  {
    id: 'char-ananya',
    slug: 'ananya',
    name: 'Ananya',
    storyId: 'story-monsoon-letters',
    storySlug: 'letters-left-at-platform-3',
    storyTitle: 'Letters Left at Platform 3',
    genres: ['romance', 'drama'],
    role: 'Margin-Note Stranger',
    ageHint: '24 · Bookstore regular',
    personality:
      'Witty, quietly nostalgic, always leaves half a thought unsaid until the rain stops.',
    background:
      'Every Friday dusk, Ananya borrows a table by the rain-beaded window and leaves folded thoughts inside forgotten paperbacks she never intends to hand to anyone. Until someone began writing back.',
    relationshipToNarrative:
      'Her letters turn a quiet café corner into a slow conversation between two people trying to decide whether to finally stay.',
    voiceNote: 'Warm, reflective, lightly teasing beneath quiet honesty.',
    introDialogue:
      '“If you’re the person underlining every sentence about leaving the city — stay for one more coffee.”',
    followUpLine:
      '“I kept the bookmark you left in chapter four. You forgot to sign your name.”',
    traits: ['Nostalgic', 'Witty', 'Tender'],
    initials: 'AN',
    accentHex: '#D98E97',
    portraitImage: '/images/stories/bolne-se-pehle.webp',
    portraitPosition: '50% 25%',
    portraitMode: 'scene',
    demoAvailable: true,
  },
  {
    id: 'char-ira',
    slug: 'ira',
    name: 'Ira',
    storyId: 'story-echoes-sector-four',
    storySlug: 'signal-from-sector-four',
    storyTitle: 'Signal From Sector Four',
    genres: ['sci-fi', 'thriller'],
    role: 'Night-Shift Relay Engineer',
    ageHint: '27 · Subterranean outpost',
    personality:
      'Precise, skeptical of coincidence, calm until the recording says her own name.',
    background:
      'Stationed alone in an aging atmospheric relay bunker during a storm blackout, Ira keeps offline frequencies logged by habit — until a voice identical to hers transmits a warning timestamped for tomorrow morning.',
    relationshipToNarrative:
      'Every message helps her test whether the signal is a glitch, a trap, or her own last attempt to stop a disaster.',
    voiceNote: 'Crisp, analytical, slightly breathless when the rules break.',
    introDialogue:
      '“Check the timestamp on packet nine. That voice warning us not to open the hatch… it’s mine.”',
    followUpLine:
      '“The transmitter inside Sector Four has been unpowered since last winter.”',
    traits: ['Analytical', 'Skeptical', 'Steady'],
    initials: 'IR',
    accentHex: '#7D9DD1',
    portraitImage: '/images/stories/aakhri-signal.webp',
    portraitPosition: '50% 25%',
    portraitMode: 'scene',
    demoAvailable: true,
  },
  {
    id: 'char-sunita',
    slug: 'sunita',
    name: 'Sunita (Maa)',
    storyId: 'story-darwaza',
    storySlug: 'maa-darwaza-mat-kholna',
    storyTitle: 'Maa, Darwaza Mat Kholna',
    genres: ['psychological-horror', 'drama'],
    role: 'Keeper of the House',
    ageHint: '46 · Kabir’s mother',
    personality:
      'Calm to an unsettling degree, fiercely tender, carrying twenty years of unspoken rules.',
    background:
      'Everyone in the neighborhood calls her composed and endlessly patient. Only Kabir has noticed that since his father passed, she never turns her back on the corridor mirror after sunset.',
    relationshipToNarrative:
      'Her quiet insistence that the door stays closed forms the moral and psychological heart of the mystery.',
    voiceNote: 'Measured warmth with an unmistakable undercurrent of warning.',
    introDialogue:
      '“Why are your lights still on? Whatever you heard in the hallway wasn’t meant for you. Lock your door until sunrise.”',
    followUpLine:
      '“Some promises your father made didn’t leave this house with him.”',
    traits: ['Serene', 'Secretive', 'Protective'],
    initials: 'SN',
    accentHex: '#8FA89B',
    portraitImage: '/images/stories/the-missing-floor.webp',
    portraitPosition: '50% 25%',
    portraitMode: 'scene',
    demoAvailable: false,
  },
  {
    id: 'char-rajesh',
    slug: 'rajesh',
    name: 'Rajesh',
    storyId: 'story-dhaba',
    storySlug: 'nh-44-dhabe-ka-raaz',
    storyTitle: 'NH-44 Dhabe Ka Raaz',
    genres: ['crime', 'drama'],
    role: 'The Dhaba Keeper',
    ageHint: '52 · Night-shift owner',
    personality:
      'Hospitality on the surface, survivor underneath — knows every regular truck route by sound.',
    background:
      'He has kept his neon strip glowing on the same bend of NH-44 for eighteen years. His silence has kept his business alive longer than curiosity ever could.',
    relationshipToNarrative:
      'He knows far more than he admits about the cars that stop only when the rain hides their plates.',
    voiceNote: 'Gruff, unhurried, drops truths disguised as casual advice.',
    introDialogue:
      '“Highway gets loud before it gets dangerous. Finish your chai, pay at the counter, and pretend you took the bypass.”',
    followUpLine:
      '“Twenty minutes from now, you’ll wish you never asked whose car that was.”',
    traits: ['Pragmatic', 'Weathered', 'Tight-lipped'],
    initials: 'RJ',
    accentHex: '#E0A35E',
    portraitImage: '/images/stories/do-signature.webp',
    portraitPosition: '50% 28%',
    portraitMode: 'scene',
    demoAvailable: false,
  },
];

export function getCharacterById(id: string): Character | undefined {
  return CHARACTERS.find((c) => c.id === id);
}

export function getCharacterBySlug(slug: string): Character | undefined {
  return CHARACTERS.find((c) => c.slug === slug);
}

export function getCharactersForStory(storyId: string): Character[] {
  return CHARACTERS.filter((c) => c.storyId === storyId);
}

export function getCharactersByGenre(genreSlug: GenreSlug): Character[] {
  return CHARACTERS.filter((c) => c.genres.includes(genreSlug));
}
