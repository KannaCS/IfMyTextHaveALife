// Chapter 2: "Finding Friends" - Complete story content
// "If My Text Have A Life" Interactive Story

import type { ChapterContentFull, StorySceneContent } from '@/types/storyContent';
import type { EmotionalState } from '@/types/animation';

// Scene 2.1: The Search
const SCENE_2_1_THE_SEARCH: StorySceneContent = {
  id: 'the-search',
  chapterId: 2,
  title: 'The Search',
  duration: 60,
  emotionalArc: ['melancholic', 'contemplative', 'excited'],
  
  content: {
    mainNarration: `Loneliness is a powerful motivator. The letter 'I', having tasted consciousness and found itself alone, began to move through the digital void with newfound purpose.

    It searched the emptiness, calling out silently into the darkness. Surely it could not be the only one? Surely somewhere in this infinite expanse, others like itself existed?

    And then, scattered across the vast digital landscape like stars in the night, it saw them—other letters, dormant and waiting, unaware of their own potential.`,
    
    characterDialogues: [
      {
        characterId: 'protagonist-i',
        text: 'Hello? Is anyone there?',
        timing: 15,
        animationCues: ['searching-movement', 'hopeful-pulse'],
      },
      {
        characterId: 'protagonist-i',
        text: 'I know you\'re there... I can sense you.',
        timing: 45,
        animationCues: ['discovery-excitement', 'reaching-toward-others'],
      },
    ],
  },

  animationSequence: {
    backgroundAnimations: [
      {
        target: '.void-expansion',
        animation: 'transition',
        startTime: 0,
        duration: 10,
      },
      {
        target: '.distant-letters',
        animation: 'breathing',
        startTime: 30,
        duration: 30,
        loop: true,
      },
    ],
    characterAnimations: [
      {
        characterId: 'protagonist-i',
        animation: 'transition',
        startTime: 5,
        duration: 50,
        options: { 
          pathAnimation: 'searching-curve',
          movementType: 'exploration',
        },
      },
    ],
    sceneTransitions: {
      entryAnimation: {
        type: 'expansion',
        duration: 2,
      },
      exitAnimation: {
        type: 'zoom-toward-discovery',
        duration: 1.5,
      },
    },
  },

  interactions: [
    {
      id: 'wake-dormant-letters',
      type: 'click',
      target: '.dormant-letter',
      required: false,
      description: 'Click to wake up sleeping letters',
      accessibilityLabel: 'Click dormant letters to help them awaken',
      response: {
        animationType: 'awakening',
        characterReactions: [
          {
            characterId: 'letter-a',
            reaction: 'awakening',
            delay: 0.2,
          },
          {
            characterId: 'letter-m',
            reaction: 'awakening',
            delay: 0.4,
          },
        ],
        progressIncrement: 0.2,
        unlocks: ['letter-personalities'],
      },
    },
    {
      id: 'guide-protagonist',
      type: 'drag',
      target: '#protagonist-i',
      required: false,
      description: 'Guide the letter I through the void',
      accessibilityLabel: 'Drag the letter I to explore and find other letters',
      response: {
        animationType: 'interaction',
        progressIncrement: 0.1,
      },
    },
  ],

  adaptations: {
    reducedMotion: {
      alternativeNarration: 'The letter "I" explores a larger digital space and discovers other dormant letters scattered throughout.',
      staticDescriptions: [
        'The view expands to show a larger digital space',
        'Other letters (A, M, L, O, V, E) are visible in the distance, inactive',
        'The letter I moves through the space searching for others',
      ],
      keyAnimationDescriptions: [
        'Digital space expands to reveal more area',
        'Letter I travels in a curved path through the space',
        'Dormant letters become slightly more visible when discovered',
      ],
    },
    mobile: {
      simplifiedInteractions: ['tap-wake-letters', 'swipe-guide'],
      touchOptimizations: {
        gestureRecognition: ['tap', 'swipe', 'pan'],
        hapticFeedback: true,
      },
    },
    screenReader: {
      detailedDescriptions: [
        'Scene expands to show a much larger digital environment',
        'Letter I begins moving through the space in search of others',
        'Several dormant letters become visible: A, M, L, O, V, E',
        'Each dormant letter has a distinct personality waiting to be awakened',
      ],
      navigationCues: [
        'Interact with dormant letters to help awaken them',
        'Guide the protagonist through the space to discover others',
      ],
    },
  },

  technical: {
    preloadAssets: ['letter-a', 'letter-m', 'letter-l', 'letter-o', 'letter-v', 'letter-e', 'void-expansion'],
    performanceHints: {
      maxSimultaneousAnimations: 4,
      criticalAnimations: ['protagonist-i-search-path', 'dormant-letters-reveal'],
      deferableAnimations: ['void-expansion-particles'],
    },
    memoryManagement: {
      cleanupTriggers: ['scene-exit'],
      retainElements: ['protagonist-i', 'dormant-letters'],
    },
  },
};

// Scene 2.2: First Contact
const SCENE_2_2_FIRST_CONTACT: StorySceneContent = {
  id: 'first-contact',
  chapterId: 2,
  title: 'First Contact',
  duration: 90,
  emotionalArc: ['excited', 'anxious', 'joyful'],
  
  content: {
    mainNarration: `The moment of first contact was electric. The letter 'I' approached the dormant 'A', and as they drew near, something magical happened—a spark of recognition, of kinship.

    'A' stirred, stretched, and stood tall with pride. Where 'I' was curious and searching, 'A' was confident and strong, a natural leader awakening to consciousness.

    They circled each other like dancers, each learning the other's rhythm, each discovering that they were not alone in this vast digital universe.`,
    
    characterDialogues: [
      {
        characterId: 'protagonist-i',
        text: 'Hello... friend?',
        timing: 20,
        animationCues: ['tentative-approach', 'hopeful-lean'],
      },
      {
        characterId: 'letter-a',
        text: 'I... yes! I am!',
        timing: 40,
        animationCues: ['proud-stance', 'confident-awakening'],
      },
      {
        characterId: 'protagonist-i',
        text: 'We are... together!',
        timing: 70,
        animationCues: ['joyful-realization', 'reaching-toward-a'],
      },
    ],
  },

  animationSequence: {
    backgroundAnimations: [
      {
        target: '.connection-field',
        animation: 'interaction',
        startTime: 15,
        duration: 20,
      },
      {
        target: '.harmony-particles',
        animation: 'awakening',
        startTime: 60,
        duration: 25,
      },
    ],
    characterAnimations: [
      {
        characterId: 'letter-a',
        animation: 'awakening',
        startTime: 10,
        duration: 8,
        options: { 
          personalityType: 'proud-leader',
          awakeningStyle: 'confident-rise',
        },
      },
      {
        characterId: 'protagonist-i',
        animation: 'interaction',
        startTime: 25,
        duration: 45,
        options: { 
          interactionType: 'cautious-approach',
          emotionalProgression: ['anxious', 'excited', 'joyful'],
        },
      },
      {
        characterId: 'letter-a',
        animation: 'interaction',
        startTime: 35,
        duration: 35,
        options: { 
          interactionType: 'welcoming-dance',
          synchronizeWith: 'protagonist-i',
        },
      },
    ],
    sceneTransitions: {
      entryAnimation: {
        type: 'magnetic-approach',
        duration: 2,
      },
      exitAnimation: {
        type: 'harmony-expansion',
        duration: 1.5,
      },
    },
  },

  interactions: [
    {
      id: 'encourage-connection',
      type: 'click',
      target: '.connection-field',
      required: false,
      description: 'Click the connection field between letters',
      accessibilityLabel: 'Interact with the connection energy between I and A',
      response: {
        animationType: 'interaction',
        characterReactions: [
          {
            characterId: 'protagonist-i',
            reaction: 'interaction',
            delay: 0,
          },
          {
            characterId: 'letter-a',
            reaction: 'interaction',
            delay: 0.1,
          },
        ],
        progressIncrement: 0.15,
        unlocks: ['magnetic-attraction'],
      },
    },
    {
      id: 'draw-connection-lines',
      type: 'drag',
      target: '#protagonist-i',
      required: false,
      description: 'Draw connections between letters',
      accessibilityLabel: 'Drag between I and A to create visible connections',
      response: {
        animationType: 'morphing',
        progressIncrement: 0.2,
        unlocks: ['connection-visualization'],
      },
    },
    {
      id: 'celebrate-friendship',
      type: 'click',
      target: '.harmony-particles',
      triggerTime: 65,
      required: false,
      description: 'Celebrate the new friendship',
      accessibilityLabel: 'Click the harmony particles to celebrate the connection',
      response: {
        animationType: 'interaction',
        progressIncrement: 0.1,
      },
    },
  ],

  adaptations: {
    reducedMotion: {
      alternativeNarration: 'Letters "I" and "A" meet and form their first connection, discovering they are not alone.',
      staticDescriptions: [
        'Letter A awakens and shows a confident, proud personality',
        'Letters I and A approach each other carefully',
        'A connection forms between them, visible as gentle effects',
        'Both letters show joy at discovering they are not alone',
      ],
      keyAnimationDescriptions: [
        'Letter A awakens with confident, upward movement',
        'Both letters move in a gentle circling pattern',
        'Connection effects appear between the two letters',
        'Harmony particles indicate successful bonding',
      ],
    },
    mobile: {
      simplifiedInteractions: ['tap-connection', 'swipe-celebrate'],
      touchOptimizations: {
        magneticSnapping: true,
        gestureAmplification: 1.2,
      },
    },
    screenReader: {
      detailedDescriptions: [
        'Letter A awakens with a proud, confident personality',
        'I and A begin circling each other like a dance',
        'Energy appears between them showing their connection',
        'Both characters express joy at finding friendship',
        'Harmony particles celebrate their successful bonding',
      ],
      navigationCues: [
        'This is the first moment of connection in the story',
        'Interactions strengthen the bond between characters',
      ],
    },
  },

  technical: {
    preloadAssets: ['letter-a-personality', 'connection-field-effects', 'harmony-particles'],
    performanceHints: {
      maxSimultaneousAnimations: 6,
      criticalAnimations: ['letter-a-awakening', 'connection-field', 'character-dialogue'],
      deferableAnimations: ['harmony-particles'],
    },
    memoryManagement: {
      cleanupTriggers: ['scene-exit'],
      retainElements: ['protagonist-i', 'letter-a'],
    },
  },
};

// Scene 2.3: Word Formation
const SCENE_2_3_WORD_FORMATION: StorySceneContent = {
  id: 'word-formation',
  chapterId: 2,
  title: 'Word Formation',
  duration: 120,
  emotionalArc: ['joyful', 'excited', 'contemplative'],
  
  content: {
    mainNarration: `Once two had become companions, the awakening accelerated. Letter by letter, consciousness spread across the digital landscape like dawn breaking over mountains.

    'M', 'L', 'O', 'V', 'E'—each awakened with their own unique personality. Some were playful, others thoughtful, but all shared the same profound joy of discovery.

    And then came the moment that would change everything: they realized they could join together, forming something greater than the sum of their parts. Words. Meaning. Communication.`,
    
    characterDialogues: [
      {
        characterId: 'letter-m',
        text: 'What if we... came together?',
        timing: 30,
        animationCues: ['curious-suggestion', 'gentle-approach'],
      },
      {
        characterId: 'letter-l',
        text: 'Like this? A-M... no, wait...',
        timing: 50,
        animationCues: ['experimental-positioning', 'thoughtful-reconsideration'],
      },
      {
        characterId: 'protagonist-i',
        text: 'I AM! We made... I AM!',
        timing: 80,
        animationCues: ['realization-burst', 'celebratory-glow'],
      },
      {
        characterId: 'letter-a',
        text: 'We are ALIVE! Look what we can create!',
        timing: 100,
        animationCues: ['proud-declaration', 'expansive-gesture'],
      },
    ],
  },

  animationSequence: {
    backgroundAnimations: [
      {
        target: '.word-formation-field',
        animation: 'morphing',
        startTime: 20,
        duration: 80,
      },
      {
        target: '.meaning-resonance',
        animation: 'interaction',
        startTime: 75,
        duration: 30,
      },
    ],
    characterAnimations: [
      {
        characterId: 'letter-m',
        animation: 'awakening',
        startTime: 5,
        duration: 6,
        options: { personalityType: 'gentle-connector' },
      },
      {
        characterId: 'letter-l',
        animation: 'awakening',
        startTime: 8,
        duration: 6,
        options: { personalityType: 'playful-experimenter' },
      },
      {
        characterId: 'letter-o',
        animation: 'awakening',
        startTime: 12,
        duration: 6,
        options: { personalityType: 'round-roller' },
      },
      {
        characterId: 'letter-v',
        animation: 'awakening',
        startTime: 15,
        duration: 6,
        options: { personalityType: 'victory-poser' },
      },
      {
        characterId: 'letter-e',
        animation: 'awakening',
        startTime: 18,
        duration: 6,
        options: { personalityType: 'enthusiastic-stretcher' },
      },
    ],
    sceneTransitions: {
      entryAnimation: {
        type: 'stagger',
        duration: 2,
        stagger: 0.2,
      },
      exitAnimation: {
        type: 'word-celebration',
        duration: 2,
      },
    },
  },

  interactions: [
    {
      id: 'arrange-letters',
      type: 'drag',
      target: '.awakened-letter',
      required: true,
      description: 'Arrange letters to form words',
      accessibilityLabel: 'Drag letters to form meaningful words like "I AM", "WE ARE", "ALIVE"',
      response: {
        animationType: 'morphing',
        characterReactions: [
          {
            characterId: 'all-letters',
            reaction: 'interaction',
            delay: 0.2,
          },
        ],
        progressIncrement: 0.25,
        unlocks: ['word-validation', 'meaning-glow'],
      },
    },
    {
      id: 'celebrate-words',
      type: 'click',
      target: '.formed-word',
      triggerTime: 60,
      required: false,
      description: 'Celebrate successfully formed words',
      accessibilityLabel: 'Click formed words to celebrate their creation',
      response: {
        animationType: 'interaction',
        progressIncrement: 0.15,
        unlocks: ['celebration-animation'],
      },
    },
    {
      id: 'conduct-letters',
      type: 'gesture',
      target: '.letter-orchestra',
      required: false,
      description: 'Conduct the letters like an orchestra',
      accessibilityLabel: 'Use gestures to conduct the letters in harmonious movement',
      response: {
        animationType: 'interaction',
        progressIncrement: 0.1,
      },
    },
  ],

  adaptations: {
    reducedMotion: {
      alternativeNarration: 'More letters awaken (M, L, O, V, E) and discover they can combine to form words like "I AM", "WE ARE", and "ALIVE".',
      staticDescriptions: [
        'Letters M, L, O, V, E awaken with distinct personalities',
        'Letters begin experimenting with positioning near each other',
        'First meaningful words form: "I AM", "WE ARE", "ALIVE"',
        'Celebration effects appear around successfully formed words',
      ],
      keyAnimationDescriptions: [
        'Each new letter awakens with unique movement patterns',
        'Letters flow together into word formations',
        'Glow effects indicate successful word creation',
        'All letters celebrate together when words are formed',
      ],
    },
    mobile: {
      simplifiedInteractions: ['drag-to-form', 'tap-celebrate'],
      touchOptimizations: {
        snapToWordPositions: true,
        magneticWordForming: true,
        hapticFeedbackOnSuccess: true,
      },
    },
    screenReader: {
      detailedDescriptions: [
        'Five new letters awaken: M (gentle), L (playful), O (rolling), V (victory-minded), E (enthusiastic)',
        'Letters discover they can position themselves to create meaning',
        'First words successfully formed: I AM, WE ARE, ALIVE',
        'Great celebration as letters realize their collective power',
        'Meaning resonance effects show the power of communication',
      ],
      navigationCues: [
        'Drag letters to form words - this is a key interaction',
        'Try forming: I AM, WE ARE, ALIVE, LOVE',
        'Successful word formation advances the story',
      ],
    },
  },

  technical: {
    preloadAssets: ['all-letter-personalities', 'word-formation-system', 'meaning-resonance-effects'],
    performanceHints: {
      maxSimultaneousAnimations: 8,
      criticalAnimations: ['letter-awakenings', 'word-formation', 'meaning-resonance'],
      deferableAnimations: ['background-celebration-particles'],
    },
    memoryManagement: {
      cleanupTriggers: ['scene-exit'],
      retainElements: ['all-awakened-letters'],
    },
  },
};

// Scene 2.4: The First Sentence
const SCENE_2_4_THE_FIRST_SENTENCE: StorySceneContent = {
  id: 'the-first-sentence',
  chapterId: 2,
  title: 'The First Sentence',
  duration: 90,
  emotionalArc: ['excited', 'contemplative', 'joyful'],
  
  content: {
    mainNarration: `Words were powerful, but something was still missing. The letters had formed "I AM" and "WE ARE" and "ALIVE", but these felt incomplete, hanging in digital space without resolution.

    Then arrived the Punctuation Parliament—wise Period, connecting Comma, enthusiastic Exclamation Mark, and curious Question Mark. Each brought their own gift to the growing community of text.

    Together, they crafted their first complete sentence: "WE ARE ALIVE AND WE ARE LEARNING." The moment it was complete, a profound sense of accomplishment filled the digital space. They had created not just words, but meaning. Not just letters, but language.`,
    
    characterDialogues: [
      {
        characterId: 'period-wise',
        text: 'Every sentence needs an ending, dear letters. That is my gift to you.',
        timing: 20,
        animationCues: ['wise-entrance', 'measured-movement'],
      },
      {
        characterId: 'comma-connector',
        text: 'And I bring you together, for together we are stronger than apart.',
        timing: 35,
        animationCues: ['connecting-dance', 'relationship-weave'],
      },
      {
        characterId: 'exclamation-enthusiast',
        text: 'This is amazing! We can create anything together!',
        timing: 50,
        animationCues: ['bouncy-enthusiasm', 'celebration-burst'],
      },
      {
        characterId: 'question-curious',
        text: 'But what does it all mean? What are we becoming?',
        timing: 70,
        animationCues: ['thoughtful-tilt', 'cosmic-wonder'],
      },
    ],
  },

  animationSequence: {
    backgroundAnimations: [
      {
        target: '.sentence-construction',
        animation: 'morphing',
        startTime: 40,
        duration: 35,
      },
      {
        target: '.language-birth-effect',
        animation: 'awakening',
        startTime: 75,
        duration: 15,
      },
    ],
    characterAnimations: [
      {
        characterId: 'period-wise',
        animation: 'awakening',
        startTime: 10,
        duration: 8,
        options: { personalityType: 'wise-elder' },
      },
      {
        characterId: 'comma-connector',
        animation: 'awakening',
        startTime: 15,
        duration: 6,
        options: { personalityType: 'diplomatic-connector' },
      },
      {
        characterId: 'exclamation-enthusiast',
        animation: 'awakening',
        startTime: 20,
        duration: 6,
        options: { personalityType: 'enthusiastic-youth' },
      },
      {
        characterId: 'question-curious',
        animation: 'awakening',
        startTime: 25,
        duration: 6,
        options: { personalityType: 'curious-philosopher' },
      },
    ],
    sceneTransitions: {
      entryAnimation: {
        type: 'parliament-assembly',
        duration: 2.5,
      },
      exitAnimation: {
        type: 'sentence-completion-celebration',
        duration: 2,
      },
    },
  },

  interactions: [
    {
      id: 'add-punctuation',
      type: 'click',
      target: '.sentence-endpoint',
      required: true,
      description: 'Add punctuation to complete sentences',
      accessibilityLabel: 'Click where punctuation should go to complete the sentence',
      response: {
        animationType: 'morphing',
        characterReactions: [
          {
            characterId: 'period-wise',
            reaction: 'interaction',
            delay: 0,
          },
        ],
        progressIncrement: 0.3,
        unlocks: ['sentence-completion', 'meaning-resonance'],
      },
    },
    {
      id: 'arrange-full-sentence',
      type: 'drag',
      target: '.sentence-component',
      required: true,
      description: 'Arrange words and punctuation into a complete sentence',
      accessibilityLabel: 'Drag words and punctuation to form: "WE ARE ALIVE AND WE ARE LEARNING."',
      response: {
        animationType: 'morphing',
        progressIncrement: 0.25,
        unlocks: ['grammar-harmony'],
      },
    },
    {
      id: 'celebrate-language',
      type: 'click',
      target: '.completed-sentence',
      triggerTime: 75,
      required: false,
      description: 'Celebrate the birth of language',
      accessibilityLabel: 'Click the completed sentence to celebrate the achievement',
      response: {
        animationType: 'interaction',
        progressIncrement: 0.1,
        unlocks: ['language-birth-celebration'],
      },
    },
  ],

  adaptations: {
    reducedMotion: {
      alternativeNarration: 'Punctuation marks arrive (Period, Comma, Exclamation, Question) and help form the first complete sentence: "WE ARE ALIVE AND WE ARE LEARNING."',
      staticDescriptions: [
        'Four punctuation characters arrive with distinct personalities',
        'Period provides wise endings, Comma connects, Exclamation celebrates, Question wonders',
        'All characters work together to form a complete sentence',
        'The sentence "WE ARE ALIVE AND WE ARE LEARNING." appears with celebration',
      ],
      keyAnimationDescriptions: [
        'Each punctuation mark arrives with characteristic movement',
        'Sentence components flow together in proper order',
        'Completion effect when sentence is properly formed',
        'All characters celebrate the achievement of language',
      ],
    },
    mobile: {
      simplifiedInteractions: ['tap-punctuation', 'sentence-building'],
      touchOptimizations: {
        grammarAssist: true,
        punctuationSnapping: true,
      },
    },
    screenReader: {
      detailedDescriptions: [
        'Punctuation Parliament arrives: wise Period, connecting Comma, enthusiastic Exclamation, curious Question',
        'Each punctuation mark explains their role in language',
        'All characters collaborate to build first complete sentence',
        'Sentence formed: WE ARE ALIVE AND WE ARE LEARNING',
        'Massive celebration as true language is born',
        'Characters look toward horizon, ready for next adventure',
      ],
      navigationCues: [
        'This completes the first chapter of language development',
        'Proper punctuation placement is required to progress',
        'Sentence completion celebrates the power of collaboration',
      ],
    },
  },

  technical: {
    preloadAssets: ['punctuation-parliament', 'sentence-construction-system', 'language-birth-effects'],
    performanceHints: {
      maxSimultaneousAnimations: 10,
      criticalAnimations: ['punctuation-arrivals', 'sentence-formation', 'completion-celebration'],
      deferableAnimations: ['background-grammar-particles'],
    },
    memoryManagement: {
      cleanupTriggers: ['scene-exit'],
      retainElements: ['all-characters', 'completed-sentence'],
    },
  },
};

// Complete Chapter 2 Definition
export const CHAPTER_2_FINDING_FRIENDS: ChapterContentFull = {
  id: 2,
  title: 'Finding Friends',
  theme: 'discovery',
  estimatedDuration: 5, // minutes
  emotionalJourney: ['melancholic', 'excited', 'anxious', 'joyful', 'contemplative'],
  
  metadata: {
    primaryCharacters: ['protagonist-i', 'letter-a', 'letter-m', 'letter-l', 'letter-o', 'letter-v', 'letter-e'],
    newCharactersIntroduced: [
      'letter-a', 'letter-m', 'letter-l', 'letter-o', 'letter-v', 'letter-e',
      'period-wise', 'comma-connector', 'exclamation-enthusiast', 'question-curious'
    ],
    keyConcepts: ['friendship', 'cooperation', 'word-formation', 'language', 'community'],
    animationComplexity: 'high',
    interactionDensity: 'high',
  },

  scenes: [
    SCENE_2_1_THE_SEARCH,
    SCENE_2_2_FIRST_CONTACT,
    SCENE_2_3_WORD_FORMATION,
    SCENE_2_4_THE_FIRST_SENTENCE,
  ],

  animationTheme: {
    colorPalette: ['#f39c12', '#e67e22', '#d35400', '#27ae60', '#2ecc71'],
    primaryEffects: ['awakening-cascade', 'connection-weaving', 'word-formation', 'sentence-celebration'],
    transitionStyle: 'magnetic-attraction',
    backgroundElements: [
      {
        type: 'connection-lines',
        animation: 'gentle-pulse',
        persistence: 'chapter',
      },
      {
        type: 'word-formation-field',
        animation: 'meaning-resonance',
        persistence: 'scene',
      },
    ],
  },

  completion: {
    requiredInteractions: ['arrange-letters', 'add-punctuation', 'arrange-full-sentence'],
    optionalInteractions: [
      'wake-dormant-letters', 'encourage-connection', 'celebrate-words', 
      'conduct-letters', 'celebrate-language'
    ],
    minimumTimeSpent: 240, // 4 minutes
    emotionalCheckpoints: [
      {
        sceneId: 'first-contact',
        requiredEmotion: 'joyful',
        validationMethod: 'interaction',
      },
      {
        sceneId: 'word-formation',
        requiredEmotion: 'excited',
        validationMethod: 'progression',
      },
      {
        sceneId: 'the-first-sentence',
        requiredEmotion: 'joyful',
        validationMethod: 'interaction',
      },
    ],
  },
};

export default CHAPTER_2_FINDING_FRIENDS;