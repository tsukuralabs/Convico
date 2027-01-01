import type { DemoScenario } from '../types/storyPreview.types';

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    storyId: 'story-tomorrow',
    characterId: 'char-aarav',
    characterName: 'Aarav',
    characterRole: 'Reluctant Time Thief',
    characterPortrait: '/images/stories/fake-sun.webp',
    sceneTitle: 'Rooftop · 11:42 PM',
    settingLine:
      'Rain cools the parapet wall. His father’s stopped watch sits faintly warm between his fingers.',
    openingNarration:
      'You catch Aarav staring down at the quiet street. Below, a single yellow window stays lit — the apartment of the stranger whose Tuesday he borrowed to stop an accident.',
    openingCharacterMessage:
      'Hey… stay on the line for a second. I did it again. I took his tomorrow so he wouldn’t get on that bus. Now I can’t remember the song my sister used to hum.',
    suggestedPromptsByTurn: [
      [
        'Can you give his Tuesday back?',
        'What did you feel when the watch stopped?',
        'Tell me the last thing you remember about her.',
      ],
      [
        'Look down at the yellow window — did he notice?',
        'If the cost keeps growing, who pays next?',
        'You saved his life, Aarav. That has to count.',
      ],
      [
        'Don’t do this alone tomorrow.',
        'What happens if we check on him tonight?',
        'Hide the watch before midnight.',
      ],
    ],
    turnResponses: [
      {
        narration:
          'A quiet breath hits the microphone. Above the alley, the neon sign across the street flickers once and settles into amber.',
        keywordRules: [
          {
            keywords: ['back', 'return', 'undo', 'give'],
            reply:
              'I don’t know how to give back time once it’s already folded into tonight. I tried leaving the watch at his door, and the hands moved backward for three seconds — then froze cold.',
          },
          {
            keywords: ['sister', 'voice', 'hum', 'song', 'remember'],
            reply:
              'Just her laugh on the balcony when the power went out. Everything else feels like someone smudged chalk across a slate. It’s terrifying how calm the empty space feels.',
          },
        ],
        defaultReply:
          'It didn’t feel like stealing — that’s the part that scares me. It felt like lifting rain off a rooftop before it hit the ground. Only when my palm went cold did I realize my own yesterday was gone.',
      },
      {
        narration:
          'Downstairs, the curtain inside the yellow window parts slightly. Someone stands there holding a phone without turning on the lamp.',
        keywordRules: [
          {
            keywords: ['window', 'notice', 'him', 'look'],
            reply:
              'Wait… he’s looking straight up at the parapet. He shouldn’t even know I’m here. People never remember the face of the person who took their hours — unless something broke.',
          },
          {
            keywords: ['cost', 'pay', 'next', 'grow'],
            reply:
              'Every time I reach for someone’s future, it stops taking tiny memories and starts reaching for people. If I borrow one more day, I think it’s going to forget I ever met you.',
          },
        ],
        defaultReply:
          'Maybe saving him does count. I just never noticed the equation only balances if someone quietly disappears from the middle of it. And tonight… I think I heard footsteps on my staircase.',
      },
      {
        narration:
          'A soft knock lands on the rooftop latch behind Aarav. The watch face glows amber once — 11:59 PM.',
        defaultReply:
          'Don’t hang up yet. Somebody is standing on the other side of the terrace door, and they just slid a paper note under the frame with my handwriting on it. It says: “Stop answering them.”',
      },
    ],
    closingNarration:
      'End of sample preview — the terrace door slowly begins to unlatch.',
    closingCharacterLine:
      'Wait… it’s midnight. If you’re coming with me to see who’s behind that door, meet me inside Convico.',
    appContinuationNote:
      'Your rooftop preview with Aarav is ready to continue inside the Convico mobile app (simulated preview).',
    maxInteractiveTurns: 3,
  },
  {
    storyId: 'story-dragon',
    characterId: 'char-veer',
    characterName: 'Veer',
    characterRole: 'The Unknowing Heir',
    characterPortrait: '/images/stories/aakhri-dragon-ka-waaris.webp',
    sceneTitle: 'Old Watch-Stone · Monsoon Dusk',
    settingLine:
      'Thunder hangs motionless above the valley. Faint ash rises upward from wet basalt.',
    openingNarration:
      'The entire village went indoors twenty minutes ago, afraid of the copper glow gathering above the clouds. Veer climbed the ridge alone — and his messages just started cutting through the storm.',
    openingCharacterMessage:
      'Breathe slow, okay? Don’t freak out. The rain just stopped hitting my jacket — it’s evaporating an inch above my shoulders. Tell me you can see the sky turning orange too.',
    suggestedPromptsByTurn: [
      [
        'I see it. Stay off the ridge edge.',
        'Does your chest still burn?',
        'Did the village elders ever warn you about this?',
      ],
      [
        'What shape is forming in the clouds?',
        'Is it coming for the village or for you?',
        'Hide in the old temple walls.',
      ],
      [
        'Don’t run. Answer it.',
        'Hold onto something grounded — talk to me.',
        'We need to warn your mother first.',
      ],
    ],
    turnResponses: [
      {
        narration:
          'A low vibration rolls down the rocky slope — not thunder, something steadier, like a slow breath inside the mountain.',
        keywordRules: [
          {
            keywords: ['elder', 'warn', 'story', 'legend', 'village'],
            reply:
              'They called it “Aakhri Agni” — the last fire — and swore it died when my grandfather was a child. Every time I asked why they still kept iron bells on the roof, they changed the topic.',
          },
          {
            keywords: ['burn', 'chest', 'heat', 'palm'],
            reply:
              'It doesn’t hurt anymore. That’s what’s weird. It feels like finally waking up from a fever and realizing my hands know what to do before I do.',
          },
        ],
        defaultReply:
          'I can’t step back from the edge. Every time I try to walk downhill, the wind bends around me like it’s keeping me facing the clouds.',
      },
      {
        narration:
          'Two wide arcs of ember light sweep across the dark storm deck. For half a heartbeat, unmistakable wings trace the horizon.',
        keywordRules: [
          {
            keywords: ['shape', 'cloud', 'wing', 'dragon'],
            reply:
              'Wings. Wide enough to cover the whole gorge. It’s not flying toward the valley — it’s circling straight over my roof like it’s been waiting for a lamp to turn on.',
          },
          {
            keywords: ['temple', 'hide', 'mother'],
            reply:
              'Stone won’t hide me if it’s listening to what’s inside my pulse. And Maa already knows… she left my father’s copper amulet on the doorstep tonight.',
          },
        ],
        defaultReply:
          'Wait — the bells down in the village just started ringing on their own. Nobody pulled the ropes. Whatever lives in those clouds finally heard us.',
      },
      {
        narration:
          'Warm copper dust drifts across the stone ridge. Every lantern in the valley goes silent at once.',
        defaultReply:
          'A second heartbeat just answered inside the ridge beneath my boots. If that really was the last dragon’s shadow… then what else did it leave sleeping down here?',
      },
    ],
    closingNarration:
      'End of sample preview — the clouds split straight above Veer’s watch-stone.',
    closingCharacterLine:
      'I’m going inside the stone tunnel before the lights fade. Come continue the journey in Convico.',
    appContinuationNote:
      'Your ridge conversation with Veer is saved locally to illustrate app handoff (simulated preview).',
    maxInteractiveTurns: 3,
  },
  {
    storyId: 'story-darwaza',
    characterId: 'char-kabir',
    characterName: 'Kabir',
    characterRole: 'The Sleepless Son',
    characterPortrait: '/images/stories/maa-darwaza-mat-kholna.webp',
    sceneTitle: 'Upstairs Corridor · 02:14 AM',
    settingLine:
      'Power-cut silence. A thin vertical slit of yellow light cuts across the terrazzo floor.',
    openingNarration:
      'The ceiling fan clicked off three minutes ago. Downstairs, the wooden store-room door his father kept bolted for twenty years is standing two inches ajar.',
    openingCharacterMessage:
      'don’t call. just text. maa is standing right outside the store room talking in a whisper… but I can hear someone quietly tapping back from inside.',
    suggestedPromptsByTurn: [
      [
        'Stay on the stairs. Don’t turn on the bulb.',
        'What is she saying to the door?',
        'Where did the key come from?',
      ],
      [
        'Does it sound like your father?',
        'Get to your room and lock the latch.',
        'Has she ever opened that room before?',
      ],
      [
        'Don’t answer if she calls your name.',
        'Check if the front bolt is still shut.',
        'Record the sound without flash.',
      ],
    ],
    turnResponses: [
      {
        narration:
          'Down the hall, the floorboard near the mosaic border gives one slow creak — closer than before.',
        keywordRules: [
          {
            keywords: ['say', 'whisper', 'talk', 'voice'],
            reply:
              'I only caught half of it. She kept saying “He didn’t break the promise. Go back to sleep before Kabir sees the hallway.” And then… silence.',
          },
          {
            keywords: ['key', 'lock', 'bolt'],
            reply:
              'Papa took that key to the hospital with him. Wait — I checked his drawer yesterday. The brass chain was still tangled inside his spectacle case.',
          },
        ],
        defaultReply:
          'I’m staying flat against the wall. The light from that crack isn’t from a torch… our house doesn’t even have an inverter hooked up to that room.',
      },
      {
        narration:
          'Three quiet knocks sound — evenly spaced, patient, from the wooden frame downstairs.',
        keywordRules: [
          {
            keywords: ['father', 'papa', 'dad'],
            reply:
              'Stop. Don’t say that. Papa had a bad cough the last two winters — whoever is tapping doesn’t breathe between knocks. It’s just waiting.',
          },
          {
            keywords: ['room', 'lock', 'latch'],
            reply:
              'My door doesn’t latch quietly. If I pull the iron bolt right now, she’ll know I was awake the whole time.',
          },
        ],
        defaultReply:
          'She stopped talking. Completely. I think she just turned toward the staircase — I can feel the shadow change along the wall.',
      },
      {
        narration:
          'Your screen brightens faintly as a second message slips in — calm, unhurried, and wrong.',
        defaultReply:
          'Wait… she didn’t walk up the stairs. My bedroom door just clicked open behind me, and the corridor downstairs is pitch dark. Someone left a dry key on my pillow.',
      },
    ],
    closingNarration: 'End of sample preview — silence settles across the corridor.',
    closingCharacterLine:
      'Whatever you do… don’t knock back. Continue the night with Kabir in Convico.',
    appContinuationNote:
      'Your corridor preview with Kabir is held locally as a simulated handoff.',
    maxInteractiveTurns: 3,
  },
  {
    storyId: 'story-dhaba',
    characterId: 'char-nisha',
    characterName: 'Nisha',
    characterRole: 'Late-Night Witness',
    characterPortrait: '/images/stories/room-service-receipt.webp',
    sceneTitle: 'NH-44 Roadside Dhaba · 01:30 AM',
    settingLine:
      'Drizzle slicks the gravel lot. Flickering tungsten bulbs hum above the wet asphalt.',
    openingNarration:
      'Between two darkened toll plazas, only three tables are occupied. A black sedan idles near the neem tree with its headlights cut. Nisha slides a folded toll receipt across your bench without blinking.',
    openingCharacterMessage:
      'Easy. Look at your chai, not the car. That sedan didn’t stop for food — they dropped a steel tiffin by the water tank when the generator flickered.',
    suggestedPromptsByTurn: [
      [
        'Did you get the number plate?',
        'What’s on that folded toll receipt?',
        'Why hasn’t the dhaba owner called the police?',
      ],
      [
        'Should we open the tiffin while they watch?',
        'Ask Rajesh who they are.',
        'Walk to the back alley and stay out of sight.',
      ],
      [
        'Wait — their brake lights just flashed.',
        'Get the receipt out before the next truck leaves.',
        'Stay calm and ask for the bill.',
      ],
    ],
    turnResponses: [
      {
        narration:
          'Across the gravel lot, windshield wipers sweep once across the dark sedan’s glass and stop.',
        keywordRules: [
          {
            keywords: ['plate', 'number', 'car', 'sedan'],
            reply:
              'Half coated in red mud from the quarry bypass. Only caught the last four digits before the rain blurred the bulb — 0419. Same sequence on a missing-transport report from last month.',
          },
          {
            keywords: ['receipt', 'paper', 'toll', 'note'],
            reply:
              'It isn’t from tonight’s plaza. It’s stamped 4:02 AM — tomorrow’s date? Wait no, check the lane number. Someone pre-stamped a detour pass to keep this highway clear.',
          },
        ],
        defaultReply:
          'Rajesh won’t dial the highway patrol because the last guy who asked questions at this bend left his bike parked here for six weeks. Read what’s scribbled on the back of that slip.',
      },
      {
        narration:
          'Behind the counter, Rajesh switches off the front floodlight, leaving only one warm string bulb glowing over the tables.',
        keywordRules: [
          {
            keywords: ['tiffin', 'open', 'check', 'box'],
            reply:
              'Don’t touch it yet — wait till a freight truck pulls between our bench and the neem tree. Whatever is inside was important enough for two people to drive in the rain with plates covered.',
          },
          {
            keywords: ['rajesh', 'owner', 'ask'],
            reply:
              'Look at his hands. He’s already wiping down the register like we’re closing early. He knows the driver’s name — he just doesn’t want to say it while the engine is still running.',
          },
        ],
        defaultReply:
          'Too quiet. The passenger door didn’t open, yet someone just walked past the tarpaulin behind the tea stove holding a brass padlock key.',
      },
      {
        narration:
          'Twin headlights flare white across the puddle-strewn gravel, illuminating the empty bench where the steel tiffin was sitting moments ago.',
        defaultReply:
          'They aren’t looking for the tiffin anymore. Look at your phone — someone just forwarded a photo of our exact table taken from across the highway divider.',
      },
    ],
    closingNarration:
      'End of sample preview — the black sedan rolls slowly toward the highway lane.',
    closingCharacterLine:
      'Grab your jacket. The night on NH-44 just started — follow the case inside Convico.',
    appContinuationNote:
      'Your NH-44 conversation with Nisha is preserved locally as a simulated handoff.',
    maxInteractiveTurns: 3,
  },
  {
    storyId: 'story-monsoon-letters',
    characterId: 'char-ananya',
    characterName: 'Ananya',
    characterRole: 'Margin-Note Stranger',
    characterPortrait: '/images/stories/bolne-se-pehle.webp',
    sceneTitle: 'Heritage Lane Café · 06:48 PM',
    settingLine:
      'Monsoon rain softens the streetlamps outside. A worn paperback rests between two cups of coffee.',
    openingNarration:
      'For four Fridays running, someone answered Ananya’s pencil notes inside the café’s loaner bookshelf. Tonight, the café bell chimes just as a folded yellow slip falls onto your saucer.',
    openingCharacterMessage:
      'Wait — don’t fold it away yet. I finally caught the person who keeps writing “stay” in the margins of my favorite chapter. Are you going to pretend it was a coincidence?',
    suggestedPromptsByTurn: [
      [
        'I only wrote it because you looked ready to leave.',
        'Why do you leave letters in books instead of speaking?',
        'Which line did you underline first?',
      ],
      [
        'Order another coffee before the rain lets up.',
        'Are you really moving away next Friday?',
        'What did you almost write on the last page?',
      ],
      [
        'Tell me your real name this time.',
        'Keep the book — bring it back tomorrow.',
        'Walk to the bookshop awning with me.',
      ],
    ],
    turnResponses: [
      {
        narration:
          'Outside the fogged glass, an umbrella passes beneath the warm yellow streetlamp, throwing long ripples over the cobblestones.',
        keywordRules: [
          {
            keywords: ['leave', 'ready', 'stay'],
            reply:
              'Good catch. I had a train ticket tucked inside my coat pocket two Fridays ago. Reading your handwriting made the platform feel a little too loud to hurry back to.',
          },
          {
            keywords: ['why', 'book', 'speak'],
            reply:
              'Paper is braver than I am. You can say something honest inside chapter four and pretend it belongs to the author if nobody writes back.',
          },
        ],
        defaultReply:
          'Page seventy-two. The sentence about cities feeling smaller after rain. I didn’t think anyone else still read that shelf.',
      },
      {
        narration:
          'The barista dims the counter bulb softly as thunder rolls gently past the rooftops.',
        keywordRules: [
          {
            keywords: ['moving', 'train', 'friday', 'away'],
            reply:
              'I haven’t decided yet. That’s the truth. Half of my boxes are taped by the door, and the other half are still open because of a stranger’s handwriting.',
          },
          {
            keywords: ['coffee', 'rain', 'order'],
            reply:
              'Two filter coffees, no rush. Honestly, this is the first Friday in a month where I hope the monsoon forgets how to stop.',
          },
        ],
        defaultReply:
          'I almost wrote my phone number on the last page… then crossed it out and wrote “sit near the window next week” instead.',
      },
      {
        narration:
          'Ananya gently turns the book toward you, revealing a single unblotted line penned beneath the chapter title.',
        defaultReply:
          'It’s Ananya. And before the rain stops — tell me one reason worth tearing up that Friday ticket.',
      },
    ],
    closingNarration:
      'End of sample preview — the rain eases to a soft shimmer outside the café glass.',
    closingCharacterLine:
      'Don’t leave chapter five unfinished. Continue with Ananya inside Convico.',
    appContinuationNote:
      'Your café conversation with Ananya is preserved locally as a simulated preview.',
    maxInteractiveTurns: 3,
  },
  {
    storyId: 'story-echoes-sector-four',
    characterId: 'char-ira',
    characterName: 'Ira',
    characterRole: 'Night-Shift Relay Engineer',
    characterPortrait: '/images/stories/aakhri-signal.webp',
    sceneTitle: 'Subterranean Relay Bunker · 03:54 AM',
    settingLine:
      'Cold concrete arches hum softly with backup generator load. One amber channel blinks unscheduled.',
    openingNarration:
      'All surface links dropped twenty minutes ago. Inside Sector Four, a single unindexed frequency just began replaying a clean three-second voice clip — timestamped twenty-one minutes into the future.',
    openingCharacterMessage:
      'Stay on this channel with me. I ran the spectrum check twice — that warning telling me not to unseal the inner hatch at 04:15… it matches my own voice print down to the breath pause.',
    suggestedPromptsByTurn: [
      [
        'Could someone be spoofing the offline frequency?',
        'What is actually behind the inner hatch?',
        'Check the clock sync before touching anything.',
      ],
      [
        'What happens if we cut power to Sector Four?',
        'Play the tail end of the recording again.',
        'Is there anyone else registered in the bunker?',
      ],
      [
        'Don’t open the hatch at 04:15.',
        'Step back into the outer corridor right now.',
        'Wait — the timestamp just shifted.',
      ],
    ],
    turnResponses: [
      {
        narration:
          'A steady fluorescent strip overhead flickers cold white once across the damp concrete platform.',
        keywordRules: [
          {
            keywords: ['spoof', 'fake', 'hack', 'someone'],
            reply:
              'I thought of that first. But the carrier wave is coming through the steel wall from the inner chamber — and the backup lock hasn’t been opened in nine months.',
          },
          {
            keywords: ['hatch', 'behind', 'door', 'inside'],
            reply:
              'Old atmospheric sensors and one sealed tape vault. Nothing that should know what I’m wearing tonight — yet the recording specifically mentions the scratch on my cuff.',
          },
        ],
        defaultReply:
          'Clock sync is locked to atomic drift. Whatever transmitted packet nine isn’t off by a few seconds — it’s waiting for 04:15 to catch up.',
      },
      {
        narration:
          'Deep beneath the relay floor, a pneumatic pressure gauge needles quietly downward with a muffled hiss.',
        keywordRules: [
          {
            keywords: ['power', 'cut', 'off', 'shut'],
            reply:
              'If I drop the breaker, the magnetic latch on the inner hatch fails open. That might be the exact mistake the voice is trying to stop.',
          },
          {
            keywords: ['else', 'alone', 'anyone', 'bunker'],
            reply:
              'Manifest says one engineer on duty. Wait — the corridor motion log just recorded two footsteps entering from Sector Three… twelve seconds ago.',
          },
        ],
        defaultReply:
          'Listen closely under the static — there’s a second line at the very end I missed before. She says: “Check who else is on the channel.”',
      },
      {
        narration:
          'The amber channel LED goes solid white. On the desk monitor, the timer hits 04:14:52.',
        defaultReply:
          'Wait. The transmission stopped looping — it just responded directly to what we typed. Whatever is inside Sector Four is listening live.',
      },
    ],
    closingNarration:
      'End of sample preview — eight seconds remain on the Sector Four timer.',
    closingCharacterLine:
      'I’m switching to the encrypted handoff before the hatch cycles. Meet me inside Convico.',
    appContinuationNote:
      'Your Sector Four transcript with Ira is preserved locally as a simulated handoff.',
    maxInteractiveTurns: 3,
  },
];

export function getDemoScenarioByStoryId(storyId: string): DemoScenario | undefined {
  return DEMO_SCENARIOS.find((scenario) => scenario.storyId === storyId);
}
