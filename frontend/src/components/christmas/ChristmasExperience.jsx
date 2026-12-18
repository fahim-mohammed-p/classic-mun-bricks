import React from 'react';
import ChristmasSnowfall from './ChristmasSnowfall';
import ChristmasSanta from './ChristmasSanta';
import ChristmasSnowman from './ChristmasSnowman';

class ChristmasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn('[Classic Mun Bricks] Christmas overlay fallback:', error);
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

/**
 * ChristmasExperience Component
 * Global festive orchestration mounted once at the App shell so snowfall,
 * Santa's occasional sleigh flight, and the corner snowman persist seamlessly
 * across route transitions without resetting or risking page render failures.
 */
const ChristmasExperience = () => {
  return (
    <ChristmasErrorBoundary>
      <ChristmasSnowfall />
      <ChristmasSanta />
      <ChristmasSnowman />
    </ChristmasErrorBoundary>
  );
};

export default ChristmasExperience;
