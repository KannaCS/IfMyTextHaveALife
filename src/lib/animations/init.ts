// GSAP Animation System Initialization for "If My Text Have A Life"

import { initializeAnimationSystem, cleanupAnimationSystem } from './index';

// Global initialization flag
let isInitialized = false;

// Initialize the animation system
export async function initGSAPSystem() {
  if (isInitialized) {
    console.warn('🎬 GSAP Animation System already initialized');
    return;
  }

  try {
    console.log('🎬 Starting GSAP Animation System initialization...');
    
    // Initialize the complete animation system
    const system = await initializeAnimationSystem();
    
    // Mark as initialized
    isInitialized = true;
    
    // Setup cleanup on page unload
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => {
        cleanupAnimationSystem();
      });
    }
    
    console.log('✅ GSAP Animation System initialized successfully');
    
    // In development, show helpful info
    if (process.env.NODE_ENV === 'development') {
      console.log(`
🎬 Animation System Ready!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Features Available:
• Character Animations (Letters, Punctuation, Spaces)
• Responsive Design Support
• Performance Optimization
• Debug Tools (Ctrl+Shift+G)
• Animation Patterns Library
• Timeline Management
• Memory Management

Debug Commands:
• window.gsapDebug.showPanel() - Show debug panel
• window.gsapDebug.logPerformance() - Performance metrics
• window.gsapDebug.testAnimation() - Test animations

Happy Animating! ✨
      `);
    }
    
    return system;
    
  } catch (error) {
    console.error('❌ Failed to initialize GSAP Animation System:', error);
    throw error;
  }
}

// Cleanup function
export function cleanupGSAPSystem() {
  if (!isInitialized) return;
  
  try {
    cleanupAnimationSystem();
    isInitialized = false;
    console.log('🧹 GSAP Animation System cleaned up');
  } catch (error) {
    console.error('❌ Error during GSAP cleanup:', error);
  }
}

// Check if system is initialized
export function isGSAPSystemInitialized(): boolean {
  return isInitialized;
}

// Export for Next.js app usage
export default initGSAPSystem;