import * as math from '../src/index.js';

const arm = { name: 'arm', base: { pos: [0, 2, 0], rot: [0, 0.6, 0] }, mount: { pos: [1, 0, 0], rot: [0.4, 0, 0] }, tip: [0, 1, 0] };
const mast = { name: 'mast', base: { pos: [1, 0, 0], rot: [0, 1.1, 0] }, mount: { pos: [0, 1.5, 0], rot: [0, 0, 0.5] }, tip: [0, 0, 1] };
const yoke = { name: 'yoke', base: { pos: [0, 0, 2], rot: [0.2, 0.3, 0] }, mount: { pos: [0, 0, 1], rot: [0, 0.8, 0] }, tip: [1, 0, 0] };
const head = { name: 'head', base: { pos: [2, 1, 0], rot: [0, 0, 0.9] }, mount: { pos: [0, 0.5, 0], rot: [0.7, 0, 0.2] }, tip: [0, 1, 0.5] };

function line(spec) {
  if (typeof math.tipY !== 'function') {
    console.log(spec.name + ' tip missing');
    return;
  }
  console.log(spec.name + ' ' + math.tipY(spec));
}

line(arm);
line(mast);
line(yoke);
line(head);
