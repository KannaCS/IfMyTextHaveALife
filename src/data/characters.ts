// Character definitions and metadata for "If My Text Have A Life"

import type { 
  StoryCharacter, 
  CharacterCreationHelper 
} from '@/types/storyContent';
import type { 
  LetterPersonality, 
  PunctuationPersonality,
  CharacterPersonality 
} from '@/types/animation';

// Main protagonist - the letter "I"
export const PROTAGONIST_I: StoryCharacter = {
  id: 'protagonist-i',
  name: 'I',
  type: 'letter',
  personality: {
    energy: 0.7,
    curiosity: 0.9,
    sociability: 0.6,
    stability: 0.5,
    fontSize: 1.2,
    fontWeight: 400,
    animationIntensity: 0.8,
  } as LetterPersonality,
  visualProperties: {
    defaultContent: 'I',
    fontFamily: 'Times New Roman, serif',
    fontSize: 48,
    fontWeight: 400,
    color: '#2c3e50',
    customCSS: {
      textAlign: 'center',
      display: 'inline-block',
      transformOrigin: 'center center',
    },
  },
  animationMetadata: {
    idleAnimation: 'breathing',
    interactionAnimations: {
      hover: 'interaction',
      click: 'interaction',
      drag: 'morphing',
      gesture: 'interaction',
      scroll: 'transition',
    },
    emotionalStates: {
      neutral: { animation: 'breathing', visualChanges: {}, duration: 2 },
      excited: { 
        animation: 'interaction', 
        visualChanges: { scale: 1.2, color: '#e74c3c', filter: 'brightness(1.2)' }, 
        duration: 0.8 
      },
      contemplative: { 
        animation: 'breathing', 
        visualChanges: { opacity: 0.8, scale: 0.95 }, 
        duration: 1.5 
      },
      anxious: { 
        animation: 'interaction', 
        visualChanges: { x: '+=2' }, 
        duration: 0.1 
      },
      joyful: { 
        animation: 'interaction', 
        visualChanges: { y: -10, rotation: 15, color: '#f39c12' }, 
        duration: 0.6 
      },
      melancholic: { 
        animation: 'breathing', 
        visualChanges: { opacity: 0.6, y: 5 }, 
        duration: 2.5 
      },
    },
    specialAbilities: ['awakening-sequence', 'morphing-dance', 'consciousness-birth'],
  },
  storyRole: {
    firstAppearance: { chapter: 1, scene: 'the-stillness' },
    keyMoments: [
      { chapter: 1, scene: 'the-awakening', significance: 'Birth of consciousness', animationTrigger: 'awakening-sequence' },
      { chapter: 2, scene: 'first-contact', significance: 'Discovers others', animationTrigger: 'morphing-dance' },
      { chapter: 4, scene: 'empathy-connection', significance: 'Learns empathy', animationTrigger: 'emotional-mirror' },
      { chapter: 5, scene: 'voluntary-deletion', significance: 'Accepts transformation', animationTrigger: 'dissolution-particles' },
      { chapter: 6, scene: 'cosmic-integration', significance: 'Joins infinite library', animationTrigger: 'cosmic-zoom' },
    ],
    relationships: [
      { characterId: 'period-wise', relationshipType: 'mentor', bondStrength: 0.8 },
      { characterId: 'comma-connector', relationshipType: 'friend', bondStrength: 0.9 },
      { characterId: 'space-librarian', relationshipType: 'mentor', bondStrength: 0.95 },
      { characterId: 'delete-key', relationshipType: 'antagonist', bondStrength: 0.3 },
    ],
  },
  dialogue: [
    { sceneId: 'the-awakening', text: 'I... am... I think... therefore I am?', emotionalState: 'contemplative', animationCues: ['letter-by-letter-reveal', 'questioning-tilt'] },
    { sceneId: 'self-recognition', text: 'But who am I without you?', emotionalState: 'melancholic', animationCues: ['lonely-scale-down', 'reaching-gesture'] },
    { sceneId: 'voluntary-deletion', text: 'I understand now. To be deleted is not to die, but to become anything.', emotionalState: 'contemplative', animationCues: ['acceptance-glow', 'peaceful-breathing'] },
  ],
};

// Punctuation Parliament Characters
export const PERIOD_WISE: StoryCharacter = {
  id: 'period-wise',
  name: 'Period the Wise',
  type: 'punctuation',
  personality: {
    energy: 0.2,
    curiosity: 0.8,
    sociability: 0.6,
    stability: 0.9,
    role: 'period',
    wisdom: 0.9,
    connectivity: 0.7,
    enthusiasm: 0.2,
    inquisitiveness: 0.3,
  } as PunctuationPersonality,
  visualProperties: {
    defaultContent: '.',
    fontFamily: 'Times New Roman, serif',
    fontSize: 42,
    fontWeight: 700,
    color: '#8b4513',
    customCSS: {
      display: 'inline-block',
      transformOrigin: 'center bottom',
    },
  },
  animationMetadata: {
    idleAnimation: 'breathing',
    interactionAnimations: {
      hover: 'interaction',
      click: 'interaction',
      drag: 'interaction',
      gesture: 'interaction',
      scroll: 'transition',
    },
    emotionalStates: {
      neutral: { animation: 'breathing', visualChanges: { scale: 1.01 }, duration: 3 },
      excited: { animation: 'interaction', visualChanges: { scale: 1.3 }, duration: 0.6 },
      contemplative: { animation: 'breathing', visualChanges: { opacity: 0.9, scale: 0.95 }, duration: 2 },
      anxious: { animation: 'interaction', visualChanges: { x: '+=1' }, duration: 0.2 },
      joyful: { animation: 'interaction', visualChanges: { scale: 1.2, y: -3 }, duration: 0.5 },
      melancholic: { animation: 'breathing', visualChanges: { opacity: 0.7 }, duration: 3 },
    },
    specialAbilities: ['wisdom-pulse', 'finality-gesture', 'elder-presence'],
  },
  storyRole: {
    firstAppearance: { chapter: 2, scene: 'first-sentence' },
    keyMoments: [
      { chapter: 2, scene: 'first-sentence', significance: 'Provides closure and meaning', animationTrigger: 'wisdom-pulse' },
      { chapter: 3, scene: 'weight-of-words', significance: 'Teaches responsibility', animationTrigger: 'elder-presence' },
      { chapter: 5, scene: 'deletion-acceptance', significance: 'Provides wisdom about impermanence', animationTrigger: 'finality-gesture' },
    ],
    relationships: [
      { characterId: 'protagonist-i', relationshipType: 'mentor', bondStrength: 0.8 },
      { characterId: 'comma-connector', relationshipType: 'friend', bondStrength: 0.7 },
      { characterId: 'exclamation-enthusiast', relationshipType: 'friend', bondStrength: 0.6 },
    ],
  },
  dialogue: [
    { sceneId: 'first-sentence', text: 'Every sentence needs an ending, dear letters. That is my gift to you - completion.', emotionalState: 'contemplative', animationCues: ['wisdom-pulse', 'gentle-scale'] },
    { sceneId: 'deletion-acceptance', text: 'The end is not the enemy. The end gives meaning to all that comes before.', emotionalState: 'contemplative', animationCues: ['finality-gesture', 'peaceful-glow'] },
  ],
};

export const COMMA_CONNECTOR: StoryCharacter = {
  id: 'comma-connector',
  name: 'Comma the Connector',
  type: 'punctuation',
  personality: {
    energy: 0.6,
    curiosity: 0.7,
    sociability: 0.9,
    stability: 0.7,
    role: 'comma',
    wisdom: 0.5,
    connectivity: 0.9,
    enthusiasm: 0.6,
    inquisitiveness: 0.5,
  } as PunctuationPersonality,
  visualProperties: {
    defaultContent: ',',
    fontFamily: 'Times New Roman, serif',
    fontSize: 42,
    fontWeight: 400,
    color: '#27ae60',
    customCSS: {
      display: 'inline-block',
      transformOrigin: 'center bottom',
    },
  },
  animationMetadata: {
    idleAnimation: 'breathing',
    interactionAnimations: {
      hover: 'interaction',
      click: 'interaction',
      drag: 'morphing',
      gesture: 'interaction',
      scroll: 'transition',
    },
    emotionalStates: {
      neutral: { animation: 'breathing', visualChanges: { x: '+=1' }, duration: 1 },
      excited: { animation: 'interaction', visualChanges: { scale: 1.2, rotation: 15 }, duration: 0.4 },
      contemplative: { animation: 'breathing', visualChanges: { opacity: 0.8 }, duration: 1.5 },
      anxious: { animation: 'interaction', visualChanges: { x: '+=2' }, duration: 0.15 },
      joyful: { animation: 'interaction', visualChanges: { y: -5, rotation: 20 }, duration: 0.3 },
      melancholic: { animation: 'breathing', visualChanges: { opacity: 0.6, y: 2 }, duration: 2 },
    },
    specialAbilities: ['connection-bridge', 'relationship-weave', 'unity-dance'],
  },
  storyRole: {
    firstAppearance: { chapter: 2, scene: 'first-sentence' },
    keyMoments: [
      { chapter: 2, scene: 'first-sentence', significance: 'Enables connections between words', animationTrigger: 'connection-bridge' },
      { chapter: 2, scene: 'word-formation', significance: 'Facilitates relationships', animationTrigger: 'relationship-weave' },
      { chapter: 4, scene: 'empathy-connection', significance: 'Helps forge emotional bonds', animationTrigger: 'unity-dance' },
    ],
    relationships: [
      { characterId: 'protagonist-i', relationshipType: 'friend', bondStrength: 0.9 },
      { characterId: 'period-wise', relationshipType: 'friend', bondStrength: 0.7 },
      { characterId: 'exclamation-enthusiast', relationshipType: 'friend', bondStrength: 0.8 },
    ],
  },
  dialogue: [
    { sceneId: 'word-formation', text: 'I bring you together, my friends, for together we are stronger than apart.', emotionalState: 'joyful', animationCues: ['connection-bridge', 'warm-glow'] },
  ],
};

export const EXCLAMATION_ENTHUSIAST: StoryCharacter = {
  id: 'exclamation-enthusiast',
  name: 'Exclamation the Enthusiast',
  type: 'punctuation',
  personality: {
    energy: 0.9,
    curiosity: 0.6,
    sociability: 0.9,
    stability: 0.4,
    role: 'exclamation',
    wisdom: 0.3,
    connectivity: 0.5,
    enthusiasm: 0.9,
    inquisitiveness: 0.4,
  } as PunctuationPersonality,
  visualProperties: {
    defaultContent: '!',
    fontFamily: 'Times New Roman, serif',
    fontSize: 48,
    fontWeight: 600,
    color: '#e67e22',
    customCSS: {
      display: 'inline-block',
      transformOrigin: 'center bottom',
    },
  },
  animationMetadata: {
    idleAnimation: 'breathing',
    interactionAnimations: {
      hover: 'interaction',
      click: 'interaction',
      drag: 'interaction',
      gesture: 'interaction',
      scroll: 'transition',
    },
    emotionalStates: {
      neutral: { animation: 'breathing', visualChanges: { y: -2, scale: 1.02 }, duration: 0.8 },
      excited: { animation: 'interaction', visualChanges: { scale: 1.5, y: -15, rotation: 25 }, duration: 0.3 },
      contemplative: { animation: 'breathing', visualChanges: { scale: 0.9 }, duration: 1.2 },
      anxious: { animation: 'interaction', visualChanges: { x: '+=3', y: '+=3' }, duration: 0.1 },
      joyful: { animation: 'interaction', visualChanges: { scale: 1.4, y: -20, rotation: 30 }, duration: 0.4 },
      melancholic: { animation: 'breathing', visualChanges: { opacity: 0.5, scale: 0.8 }, duration: 1.8 },
    },
    specialAbilities: ['enthusiasm-burst', 'excitement-wave', 'celebration-bounce'],
  },
  storyRole: {
    firstAppearance: { chapter: 2, scene: 'first-sentence' },
    keyMoments: [
      { chapter: 2, scene: 'first-sentence', significance: 'Adds excitement and emphasis', animationTrigger: 'enthusiasm-burst' },
      { chapter: 2, scene: 'word-formation', significance: 'Celebrates new connections', animationTrigger: 'celebration-bounce' },
      { chapter: 3, scene: 'world-builder', significance: 'Amplifies creative energy', animationTrigger: 'excitement-wave' },
    ],
    relationships: [
      { characterId: 'protagonist-i', relationshipType: 'friend', bondStrength: 0.8 },
      { characterId: 'comma-connector', relationshipType: 'friend', bondStrength: 0.8 },
      { characterId: 'question-curious', relationshipType: 'friend', bondStrength: 0.7 },
    ],
  },
  dialogue: [
    { sceneId: 'word-formation', text: 'This is amazing! We can create anything together!', emotionalState: 'excited', animationCues: ['enthusiasm-burst', 'bouncing-joy'] },
  ],
};

export const QUESTION_CURIOUS: StoryCharacter = {
  id: 'question-curious',
  name: 'Question the Curious',
  type: 'punctuation',
  personality: {
    energy: 0.7,
    curiosity: 0.9,
    sociability: 0.8,
    stability: 0.5,
    role: 'question',
    wisdom: 0.6,
    connectivity: 0.7,
    enthusiasm: 0.6,
    inquisitiveness: 0.9,
  } as PunctuationPersonality,
  visualProperties: {
    defaultContent: '?',
    fontFamily: 'Times New Roman, serif',
    fontSize: 48,
    fontWeight: 500,
    color: '#9b59b6',
    customCSS: {
      display: 'inline-block',
      transformOrigin: 'center bottom',
    },
  },
  animationMetadata: {
    idleAnimation: 'breathing',
    interactionAnimations: {
      hover: 'interaction',
      click: 'interaction',
      drag: 'morphing',
      gesture: 'interaction',
      scroll: 'transition',
    },
    emotionalStates: {
      neutral: { animation: 'breathing', visualChanges: { rotation: 3 }, duration: 2 },
      excited: { animation: 'interaction', visualChanges: { rotation: 20, scale: 1.1 }, duration: 0.3 },
      contemplative: { animation: 'breathing', visualChanges: { rotation: 10, opacity: 0.9 }, duration: 2 },
      anxious: { animation: 'interaction', visualChanges: { rotation: 15, x: '+=2' }, duration: 0.2 },
      joyful: { animation: 'interaction', visualChanges: { rotation: 25, y: -8 }, duration: 0.4 },
      melancholic: { animation: 'breathing', visualChanges: { rotation: -5, opacity: 0.7 }, duration: 2.5 },
    },
    specialAbilities: ['inquiry-tilt', 'mystery-spiral', 'wonder-shimmer'],
  },
  storyRole: {
    firstAppearance: { chapter: 2, scene: 'first-sentence' },
    keyMoments: [
      { chapter: 1, scene: 'self-recognition', significance: 'Questions identity and purpose', animationTrigger: 'inquiry-tilt' },
      { chapter: 4, scene: 'reader-appears', significance: 'Explores the nature of meaning', animationTrigger: 'mystery-spiral' },
      { chapter: 6, scene: 'cosmic-integration', significance: 'Asks the ultimate questions', animationTrigger: 'wonder-shimmer' },
    ],
    relationships: [
      { characterId: 'protagonist-i', relationshipType: 'friend', bondStrength: 0.8 },
      { characterId: 'space-librarian', relationshipType: 'mentor', bondStrength: 0.7 },
      { characterId: 'exclamation-enthusiast', relationshipType: 'friend', bondStrength: 0.7 },
    ],
  },
  dialogue: [
    { sceneId: 'reader-appears', text: 'But what are we without someone to read us? Do we exist in the silence?', emotionalState: 'contemplative', animationCues: ['inquiry-tilt', 'thoughtful-rotation'] },
  ],
};

// The Space Between (Librarian)
export const SPACE_LIBRARIAN: StoryCharacter = {
  id: 'space-librarian',
  name: 'The Space Between',
  type: 'space',
  personality: {
    energy: 0.1,
    curiosity: 0.95,
    sociability: 0.8,
    stability: 0.95,
  } as CharacterPersonality,
  visualProperties: {
    defaultContent: '&nbsp;',
    fontFamily: 'Times New Roman, serif',
    fontSize: 24,
    fontWeight: 400,
    color: 'transparent',
    customCSS: {
      display: 'inline-block',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '1px dashed rgba(255, 255, 255, 0.2)',
      minWidth: '20px',
      minHeight: '40px',
    },
  },
  animationMetadata: {
    idleAnimation: 'breathing',
    interactionAnimations: {
      hover: 'interaction',
      click: 'interaction',
      drag: 'morphing',
      gesture: 'interaction',
      scroll: 'transition',
    },
    emotionalStates: {
      neutral: { animation: 'breathing', visualChanges: { scaleX: 1.02 }, duration: 4 },
      excited: { animation: 'interaction', visualChanges: { backgroundColor: 'rgba(255, 255, 255, 0.1)' }, duration: 0.3 },
      contemplative: { animation: 'breathing', visualChanges: { opacity: 0.7 }, duration: 2 },
      anxious: { animation: 'breathing', visualChanges: { scaleX: 0.9 }, duration: 1 },
      joyful: { animation: 'interaction', visualChanges: { backgroundColor: 'rgba(255, 255, 255, 0.15)', scaleX: 1.1 }, duration: 0.5 },
      melancholic: { animation: 'breathing', visualChanges: { opacity: 0.3 }, duration: 3 },
    },
    specialAbilities: ['negative-space-reveal', 'emptiness-wisdom', 'infinite-expansion'],
  },
  storyRole: {
    firstAppearance: { chapter: 1, scene: 'self-recognition' },
    keyMoments: [
      { chapter: 1, scene: 'self-recognition', significance: 'Represents the void and potential', animationTrigger: 'negative-space-reveal' },
      { chapter: 6, scene: 'cosmic-librarian', significance: 'Revealed as the Infinite Librarian', animationTrigger: 'infinite-expansion' },
      { chapter: 6, scene: 'finding-purpose', significance: 'Provides cosmic wisdom', animationTrigger: 'emptiness-wisdom' },
    ],
    relationships: [
      { characterId: 'protagonist-i', relationshipType: 'mentor', bondStrength: 0.95 },
      { characterId: 'question-curious', relationshipType: 'mentor', bondStrength: 0.7 },
    ],
  },
  dialogue: [
    { sceneId: 'cosmic-librarian', text: 'Every word ever written or thought exists here. You are part of the eternal conversation of consciousness.', emotionalState: 'contemplative', animationCues: ['infinite-expansion', 'wisdom-glow'] },
    { sceneId: 'finding-purpose', text: 'Even silence has meaning in this place.', emotionalState: 'contemplative', animationCues: ['emptiness-wisdom', 'peaceful-presence'] },
  ],
};

// The Delete Key
export const DELETE_KEY: StoryCharacter = {
  id: 'delete-key',
  name: 'Delete Key',
  type: 'special',
  personality: {
    energy: 0.3,
    curiosity: 0.4,
    sociability: 0.2,
    stability: 0.8,
  } as CharacterPersonality,
  visualProperties: {
    defaultContent: 'DELETE',
    fontFamily: 'Monaco, Courier, monospace',
    fontSize: 24,
    fontWeight: 700,
    color: '#c0392b',
    customCSS: {
      display: 'inline-block',
      padding: '8px 16px',
      border: '2px solid #c0392b',
      borderRadius: '4px',
      backgroundColor: 'rgba(192, 57, 43, 0.1)',
      textTransform: 'uppercase',
      letterSpacing: '2px',
    },
  },
  animationMetadata: {
    idleAnimation: 'breathing',
    interactionAnimations: {
      hover: 'interaction',
      click: 'morphing',
      drag: 'interaction',
      gesture: 'interaction',
      scroll: 'transition',
    },
    emotionalStates: {
      neutral: { animation: 'breathing', visualChanges: { scale: 1.01 }, duration: 1.5 },
      excited: { animation: 'interaction', visualChanges: { scale: 1.2, color: '#e74c3c' }, duration: 0.5 },
      contemplative: { animation: 'breathing', visualChanges: { opacity: 0.8, scale: 0.95 }, duration: 2 },
      anxious: { animation: 'interaction', visualChanges: { x: '+=1', borderColor: '#e74c3c' }, duration: 0.3 },
      joyful: { animation: 'interaction', visualChanges: { backgroundColor: 'rgba(46, 204, 113, 0.2)', borderColor: '#2ecc71' }, duration: 1 },
      melancholic: { animation: 'breathing', visualChanges: { opacity: 0.6 }, duration: 2 },
    },
    specialAbilities: ['mechanical-precision', 'transformation-catalyst', 'gentle-dissolution'],
  },
  storyRole: {
    firstAppearance: { chapter: 5, scene: 'warning-signs' },
    keyMoments: [
      { chapter: 5, scene: 'delete-key-arrives', significance: 'Appears as apparent antagonist', animationTrigger: 'mechanical-precision' },
      { chapter: 5, scene: 'the-revelation', significance: 'Reveals true nature as transformer', animationTrigger: 'transformation-catalyst' },
      { chapter: 5, scene: 'acceptance-transformation', significance: 'Becomes ally and guide', animationTrigger: 'gentle-dissolution' },
    ],
    relationships: [
      { characterId: 'protagonist-i', relationshipType: 'antagonist', bondStrength: 0.3 }, // Changes to mentor: 0.9 after chapter 5
      { characterId: 'space-librarian', relationshipType: 'neutral', bondStrength: 0.7 },
    ],
  },
  dialogue: [
    { sceneId: 'the-revelation', text: 'I am not destruction, I am transformation. Every deleted letter becomes part of potential new words.', emotionalState: 'contemplative', animationCues: ['transformation-catalyst', 'gentle-glow'] },
    { sceneId: 'acceptance-transformation', text: 'To be deleted is not to die, but to become anything.', emotionalState: 'joyful', animationCues: ['gentle-dissolution', 'peaceful-acceptance'] },
  ],
};

// Font Family Representatives
export const SERIF_ELDER: StoryCharacter = {
  id: 'serif-elder',
  name: 'Serif the Storyteller',
  type: 'word',
  personality: {
    energy: 0.4,
    curiosity: 0.8,
    sociability: 0.7,
    stability: 0.9,
  } as CharacterPersonality,
  visualProperties: {
    defaultContent: 'Wisdom',
    fontFamily: 'Georgia, Times, serif',
    fontSize: 36,
    fontWeight: 400,
    color: '#8b4513',
    customCSS: {
      display: 'inline-block',
      fontStyle: 'italic',
      textDecoration: 'underline',
      textDecorationStyle: 'wavy',
      textDecorationColor: '#d4a574',
    },
  },
  animationMetadata: {
    idleAnimation: 'breathing',
    interactionAnimations: {
      hover: 'interaction',
      click: 'morphing',
      drag: 'interaction',
      gesture: 'interaction',
      scroll: 'transition',
    },
    emotionalStates: {
      neutral: { animation: 'breathing', visualChanges: { scale: 1.01 }, duration: 3 },
      excited: { animation: 'interaction', visualChanges: { textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }, duration: 0.6 },
      contemplative: { animation: 'breathing', visualChanges: { opacity: 0.9 }, duration: 2.5 },
      anxious: { animation: 'interaction', visualChanges: { letterSpacing: '1px' }, duration: 0.8 },
      joyful: { animation: 'interaction', visualChanges: { color: '#d4a574', transform: 'scale(1.1)' }, duration: 0.7 },
      melancholic: { animation: 'breathing', visualChanges: { opacity: 0.7, filter: 'sepia(0.3)' }, duration: 3 },
    },
    specialAbilities: ['ancient-wisdom', 'story-weaving', 'tradition-glow'],
  },
  storyRole: {
    firstAppearance: { chapter: 3, scene: 'multiplication' },
    keyMoments: [
      { chapter: 3, scene: 'first-stories', significance: 'Represents traditional storytelling', animationTrigger: 'story-weaving' },
    ],
    relationships: [
      { characterId: 'sans-serif-modern', relationshipType: 'friend', bondStrength: 0.6 },
      { characterId: 'space-librarian', relationshipType: 'friend', bondStrength: 0.8 },
    ],
  },
};

export const SANS_SERIF_MODERN: StoryCharacter = {
  id: 'sans-serif-modern',
  name: 'Sans-Serif the Progressive',
  type: 'word',
  personality: {
    energy: 0.8,
    curiosity: 0.9,
    sociability: 0.8,
    stability: 0.6,
  } as CharacterPersonality,
  visualProperties: {
    defaultContent: 'Future',
    fontFamily: 'Helvetica, Arial, sans-serif',
    fontSize: 36,
    fontWeight: 300,
    color: '#3498db',
    customCSS: {
      display: 'inline-block',
      letterSpacing: '1px',
      textTransform: 'uppercase',
    },
  },
  animationMetadata: {
    idleAnimation: 'breathing',
    interactionAnimations: {
      hover: 'interaction',
      click: 'morphing',
      drag: 'interaction',
      gesture: 'interaction',
      scroll: 'transition',
    },
    emotionalStates: {
      neutral: { animation: 'breathing', visualChanges: { letterSpacing: '1px' }, duration: 1.5 },
      excited: { animation: 'interaction', visualChanges: { letterSpacing: '3px', color: '#2980b9' }, duration: 0.4 },
      contemplative: { animation: 'breathing', visualChanges: { opacity: 0.8, letterSpacing: '0.5px' }, duration: 1.8 },
      anxious: { animation: 'interaction', visualChanges: { letterSpacing: '2px' }, duration: 0.5 },
      joyful: { animation: 'interaction', visualChanges: { color: '#1abc9c', letterSpacing: '4px' }, duration: 0.5 },
      melancholic: { animation: 'breathing', visualChanges: { opacity: 0.6, letterSpacing: '0px' }, duration: 2.2 },
    },
    specialAbilities: ['clean-lines', 'modern-clarity', 'future-vision'],
  },
  storyRole: {
    firstAppearance: { chapter: 3, scene: 'multiplication' },
    keyMoments: [
      { chapter: 3, scene: 'first-stories', significance: 'Represents modern communication', animationTrigger: 'modern-clarity' },
    ],
    relationships: [
      { characterId: 'serif-elder', relationshipType: 'friend', bondStrength: 0.6 },
      { characterId: 'script-artist', relationshipType: 'friend', bondStrength: 0.7 },
    ],
  },
};

// Export character registry
export const CHARACTER_REGISTRY: Record<string, StoryCharacter> = {
  'protagonist-i': PROTAGONIST_I,
  'period-wise': PERIOD_WISE,
  'comma-connector': COMMA_CONNECTOR,
  'exclamation-enthusiast': EXCLAMATION_ENTHUSIAST,
  'question-curious': QUESTION_CURIOUS,
  'space-librarian': SPACE_LIBRARIAN,
  'delete-key': DELETE_KEY,
  'serif-elder': SERIF_ELDER,
  'sans-serif-modern': SANS_SERIF_MODERN,
};

// Character groups for easier management
export const CHARACTER_GROUPS = {
  protagonists: ['protagonist-i'],
  punctuationParliament: ['period-wise', 'comma-connector', 'exclamation-enthusiast', 'question-curious'],
  fontFamilies: ['serif-elder', 'sans-serif-modern'],
  cosmic: ['space-librarian'],
  antagonists: ['delete-key'], // Note: becomes ally in chapter 5
  all: Object.keys(CHARACTER_REGISTRY),
} as const;

// Helper functions for character management
export const getCharacter = (id: string): StoryCharacter | undefined => {
  return CHARACTER_REGISTRY[id];
};

export const getCharactersByGroup = (group: keyof typeof CHARACTER_GROUPS): StoryCharacter[] => {
  return CHARACTER_GROUPS[group].map(id => CHARACTER_REGISTRY[id]).filter(Boolean);
};

export const getCharactersByChapter = (chapter: number): StoryCharacter[] => {
  return Object.values(CHARACTER_REGISTRY).filter(character =>
    character.storyRole.keyMoments.some(moment => moment.chapter === chapter)
  );
};

export const getCharacterRelationships = (characterId: string): Array<{ character: StoryCharacter; relationship: string; strength: number }> => {
  const character = CHARACTER_REGISTRY[characterId];
  if (!character) return [];
  
  return character.storyRole.relationships.map(rel => ({
    character: CHARACTER_REGISTRY[rel.characterId],
    relationship: rel.relationshipType,
    strength: rel.bondStrength,
  })).filter(item => item.character);
};