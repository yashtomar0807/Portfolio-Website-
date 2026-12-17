export const WORLD = {
  width: 960,
  height: 600
};
export const SPAWN = {
  outdoor: {
    x: 660,
    y: 460
  },
  indoor: {
    x: 495,
    y: 470
  }
};
export const DOOR = {
    x: 660,
    y: 338
  },
  EXIT = {
    x: 495,
    y: 526
  },
  BED = {
    x: 250,
    y: 284
  };
export const STATIONS = {
  about: {
    x: 405,
    y: 218,
    label: 'Photo frame'
  },
  projects: {
    x: 705,
    y: 252,
    label: 'Computer'
  },
  skills: {
    x: 705,
    y: 426,
    label: 'Bookshelf'
  },
  contact: {
    x: 365,
    y: 426,
    label: 'Mailbox'
  }
};
export const TREES = [...Array.from({
  length: 12
}, (_, i) => ({
  x: i * 86 - 32,
  y: -36
})), ...Array.from({
  length: 12
}, (_, i) => ({
  x: i * 86 + 6,
  y: 19
})), {
  x: -28,
  y: 107
}, {
  x: 44,
  y: 124
}, {
  x: -25,
  y: 216
}, {
  x: -30,
  y: 445
}, {
  x: 38,
  y: 505
}, {
  x: 122,
  y: 548
}, {
  x: 867,
  y: 109
}, {
  x: 920,
  y: 177
}, {
  x: 877,
  y: 480
}, {
  x: 795,
  y: 538
}];
export function getColliders(scene) {
  if (scene === 'indoor') return [{
    x: 0,
    y: 0,
    w: 960,
    h: 142
  }, {
    x: 0,
    y: 0,
    w: 150,
    h: 600
  }, {
    x: 810,
    y: 0,
    w: 150,
    h: 600
  }, {
    x: 0,
    y: 546,
    w: 960,
    h: 54
  }, {
    x: 191,
    y: 153,
    w: 116,
    h: 137
  }, {
    x: 637,
    y: 154,
    w: 133,
    h: 75
  }, {
    x: 640,
    y: 321,
    w: 133,
    h: 79
  }, {
    x: 338,
    y: 333,
    w: 53,
    h: 66
  }, {
    x: 197,
    y: 385,
    w: 78,
    h: 72
  }];
  return [{
    x: 530,
    y: 169,
    w: 258,
    h: 151
  }, {
    x: 100,
    y: 240,
    w: 256,
    h: 112
  }, {
    x: 804,
    y: 336,
    w: 58,
    h: 30
  }, {
    x: 396,
    y: 380,
    w: 26,
    h: 25
  }, {
    x: 245,
    y: 478,
    w: 30,
    h: 24
  }, ...TREES.map(({
    x,
    y
  }) => ({
    x: x + 19,
    y: y + 49,
    w: 56,
    h: 42
  })), {
    x: 71,
    y: 172,
    w: 416,
    h: 14
  }, {
    x: 822,
    y: 191,
    w: 84,
    h: 14
  }];
}
