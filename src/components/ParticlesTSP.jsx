import React from 'react';

let TSP = null;
try {
  // Optional dependency; might not be installed
  // eslint-disable-next-line import/no-extraneous-dependencies, global-require
  TSP = require('react-tsparticles').Particles;
} catch (e) {
  TSP = null;
}

export default function ParticlesTSP(props) {
  if (!TSP) return null;
  return <TSP {...props} />;
}
