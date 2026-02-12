/**
 * FlowGradient - A lightweight plugin to add flowing dynamic gradient backgrounds
 * @version 1.0.0
 * @description Adds flowing dynamic gradient backgrounds to any element with just one line of code
 * @author 
 * @license MIT
 */

class FlowGradient {
  constructor(element, options = {}) {
    this.element = typeof element === 'string' ? document.querySelector(element) : element;
    if (!this.element) {
      console.error('FlowGradient: Element not found');
      return;
    }

    // Default options
    this.options = {
      colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'],
      duration: 8,
      ease: 'linear',
      angle: 45,
      ...options
    };

    this.animationId = null;
    this.startTime = 0;

    // Set initial styles
    this.element.style.position = 'relative';
    this.element.style.overflow = 'hidden';
    this.element.style.background = this.createGradient(0);

    // Start animation
    this.startAnimation();
  }

  createGradient(progress) {
    const { colors, angle } = this.options;
    const colorStops = [];
    
    for (let i = 0; i < colors.length; i++) {
      const position = ((i / (colors.length - 1)) + progress) % 1;
      colorStops.push(`${colors[i]} ${position * 100}%`);
    }

    return `linear-gradient(${angle}deg, ${colorStops.join(', ')})`;
  }

  animate(timestamp) {
    if (!this.startTime) this.startTime = timestamp;
    const progress = ((timestamp - this.startTime) / (this.options.duration * 1000)) % 1;
    
    this.element.style.background = this.createGradient(progress);
    this.animationId = requestAnimationFrame(this.animate.bind(this));
  }

  startAnimation() {
    if (!this.animationId) {
      this.animationId = requestAnimationFrame(this.animate.bind(this));
    }
  }

  stopAnimation() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  updateOptions(newOptions) {
    this.options = { ...this.options, ...newOptions };
    this.startTime = 0; // Reset animation
  }
}

// Export as a global function for easy use
if (typeof window !== 'undefined') {
  window.FlowGradient = FlowGradient;
}

// Export as a module for ES6 imports
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FlowGradient;
}

// Export as ES6 module
export default FlowGradient;