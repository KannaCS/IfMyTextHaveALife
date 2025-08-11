# GSAP Animation System for "If My Text Have A Life"

This directory contains a complete GSAP-based animation system designed specifically for the interactive storytelling experience. The system provides character animations, performance optimization, responsive design support, and comprehensive debugging tools.

## 🎬 System Overview

The animation system is built around the concept of text characters as living entities with personalities, emotions, and interactive behaviors. It supports:

- **Character-based animations** for letters, punctuation, and spaces
- **Performance optimization** with device-specific configurations
- **Responsive design** that adapts to different screen sizes
- **Accessibility support** with reduced motion preferences
- **Development tools** for debugging and testing animations

## 📁 File Structure

```
src/lib/animations/
├── index.ts                    # Main export file
├── init.ts                     # System initialization
├── gsap-config.ts             # Core GSAP configuration
├── AnimationManager.ts         # Main animation orchestrator
├── CharacterAnimations.ts      # Character-specific animations
├── PerformanceOptimizer.ts     # Performance and memory management
├── ResponsiveAnimations.ts     # Responsive design system
├── AnimationPatterns.ts        # Reusable animation patterns
├── DebugTools.ts              # Development and debugging tools
└── README.md                   # This documentation
```

## 🚀 Quick Start

### 1. Initialize the System

```typescript
// In your main layout or app component
import initGSAPSystem from '@/lib/animations/init';

// Initialize on app startup
useEffect(() => {
  initGSAPSystem();
}, []);
```

### 2. Create Character Animations

```typescript
import { CharacterAnimationFactory, CHARACTER_ANIMATION_PRESETS } from '@/lib/animations';

// Create a letter animation
const letterElement = document.querySelector('.letter-h');
const letterAnimation = CharacterAnimationFactory.createAnimation(
  letterElement,
  'letter',
  CHARACTER_ANIMATION_PRESETS.energeticLetter
);

// Play the awakening animation
letterAnimation.playAnimation('awakening');
```

### 3. Use Animation Patterns

```typescript
import { AnimationPatternRegistry } from '@/lib/animations';

// Get letter elements
const letterElements = document.querySelectorAll('.story-letter');

// Create a wave entrance animation
const timeline = AnimationPatternRegistry.createAnimation(
  'Text Wave',
  letterElements,
  { amplitude: 20, duration: 1.5 }
);

timeline?.play();
```

## 🎭 Character Animation System

### Character Types

- **Letters**: Individual letter animations with personalities
- **Punctuation**: Special behaviors for periods, commas, exclamations, etc.
- **Spaces**: Subtle animations for space characters (the Librarian)
- **Words**: Group animations for entire words
- **Sentences**: Scene-level animations

### Animation Types

- **Breathing**: Subtle idle animations
- **Awakening**: Letters coming to life
- **Interaction**: Response to user interactions
- **Morphing**: Transforming between different characters
- **Transition**: Emotional state changes

### Example Usage

```typescript
// Create different character types
const letterAnim = new LetterAnimation(element, {
  energy: 0.8,
  curiosity: 0.7,
  sociability: 0.6,
  stability: 0.5,
  fontSize: 1.1,
  fontWeight: 600,
  animationIntensity: 0.8
});

const punctuationAnim = new PunctuationAnimation(element, {
  energy: 0.2,
  curiosity: 0.8,
  sociability: 0.6,
  stability: 0.9,
  role: 'period',
  wisdom: 0.9
});
```

## ⚡ Performance Optimization

The system automatically detects device capabilities and adjusts animation complexity:

### Performance Levels
- **Low**: Mobile devices, reduced animations
- **Medium**: Tablets, balanced performance
- **High**: Desktop, full effects

### Features
- **Animation pooling** for memory efficiency
- **Viewport culling** to pause off-screen animations
- **Memory management** with automatic cleanup
- **Device detection** for optimal settings

## 📱 Responsive Design

The system adapts to different screen sizes and device capabilities:

```typescript
import { ResponsiveAnimationUtils } from '@/lib/animations';

// Get responsive values
const fontSize = ResponsiveAnimationUtils.getResponsiveFontSize({
  mobile: 14,
  tablet: 16,
  desktop: 18,
  wide: 20
});

const duration = ResponsiveAnimationUtils.getResponsiveDuration(1.0);
const shouldUseEffects = ResponsiveAnimationUtils.shouldEnableComplexEffects();
```

## 🎨 Animation Patterns

Pre-built animation patterns for common sequences:

### Entrance Patterns
- **Letter Awakening**: Characters come to life individually
- **Typewriter Effect**: Text appears as if being typed
- **Text Wave**: Wave-like entrance effect

### Interaction Patterns
- **Character Hover**: Personality-based hover effects
- **Character Click**: Energetic click responses

### Emotional Patterns
- **Excitement Wave**: Characters become excited in sequence
- **Contemplation**: Thoughtful, slower state
- **Anxiety**: Nervous, jittery movements

### Transformation Patterns
- **Word Morph**: Smooth word transformations
- **Letter Morph**: Individual letter changes

## 🛠️ Development Tools

### Debug Panel
Press `Ctrl+Shift+G` (or `Cmd+Shift+G` on Mac) to toggle the debug panel:
- View active timelines
- Monitor performance metrics
- Control animations
- View device capabilities

### Console Commands
```javascript
// Available in development mode
window.gsapDebug.showPanel();          // Show debug panel
window.gsapDebug.logPerformance();     // Log performance metrics
window.gsapDebug.pauseAll();           // Pause all animations
window.gsapDebug.resumeAll();          // Resume all animations
window.gsapDebug.testAnimation(name, factory); // Test animations
```

### NPM Scripts
```bash
npm run dev                 # Development with standard settings
npm run dev:debug          # Development with debug mode enabled
npm run type-check         # TypeScript validation
npm run test:animations    # Animation system type checking
npm run build:analyze      # Build with bundle analysis
```

## ♿ Accessibility

The system respects user preferences:

- **Reduced Motion**: Automatically detected and respected
- **High Contrast**: Supported through CSS custom properties
- **Screen Readers**: Animations provide meaningful descriptions
- **Keyboard Navigation**: Full keyboard support

## 🧪 Testing Animations

```typescript
import { AnimationTester } from '@/lib/animations';

const tester = new AnimationTester();

// Test an animation
await tester.testAnimation('Letter Awakening', () => {
  return letterAnimation.playAnimation('awakening');
}, 0.8); // Expected duration

// Get test report
console.log(tester.generateTestReport());
```

## 🎯 Performance Monitoring

```typescript
import { performanceMonitor } from '@/lib/animations';

// Start monitoring
performanceMonitor.startTracking();

// Get metrics
const metrics = performanceMonitor.getMetrics();
console.log(`FPS: ${metrics.fps}, Memory: ${metrics.memoryUsage}MB`);
```

## 🔧 Configuration

### Environment Variables
```bash
GSAP_DEBUG=true                      # Enable debug mode
ANIMATION_PERFORMANCE_LEVEL=high     # Force performance level
```

### GSAP Config Customization
```typescript
import { GSAPConfigurator, GSAP_CONFIG } from '@/lib/animations';

// Update performance level
GSAPConfigurator.updatePerformanceLevel('high');

// Check capabilities
const capabilities = GSAPConfigurator.getCapabilities();
```

## 📚 Advanced Usage

### Custom Animation Patterns
```typescript
import { AnimationPatternRegistry } from '@/lib/animations';

// Register custom pattern
AnimationPatternRegistry.registerPattern({
  name: 'Custom Bounce',
  description: 'Custom bouncing animation',
  duration: 1.0,
  create: (elements, options) => {
    const timeline = gsap.timeline();
    timeline.to(elements, {
      y: -20,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.1,
      yoyo: true,
      repeat: 1
    });
    return timeline;
  }
});
```

### Timeline Management
```typescript
import { animationManager } from '@/lib/animations';

// Create managed timeline
const timeline = animationManager.createTimeline({
  chapter: 1,
  scene: 'opening',
  duration: 2.0,
  performanceLevel: 'medium',
  accessibilityMode: false,
  deviceType: 'desktop'
});

// Timeline is automatically managed and optimized
timeline.to('.text', { opacity: 1, duration: 1 });
timeline.play();
```

## 🚨 Troubleshooting

### Common Issues

1. **Animations not playing**: Check if system is initialized
   ```typescript
   import { isGSAPSystemInitialized } from '@/lib/animations/init';
   console.log('System ready:', isGSAPSystemInitialized());
   ```

2. **Performance issues**: Check current performance level
   ```typescript
   import { performanceOptimizer } from '@/lib/animations';
   const level = performanceOptimizer.detectDeviceCapabilities().performanceLevel;
   console.log('Performance level:', level);
   ```

3. **Memory leaks**: Ensure proper cleanup
   ```typescript
   import { cleanupGSAPSystem } from '@/lib/animations/init';
   
   useEffect(() => {
     return () => {
       cleanupGSAPSystem();
     };
   }, []);
   ```

## 📄 License

This animation system is part of the "If My Text Have A Life" project and follows the same licensing terms.

---

For more information about the story concept and technical architecture, see:
- `story-concept-blueprint.md`
- `TECHNICAL_ARCHITECTURE.md`