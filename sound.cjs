'use strict';
const fs = require('node:fs');
const path = require('node:path');
const sampleRate = 44100;
const samples = Math.round(sampleRate * 0.95);
const buffer = Buffer.alloc(44 + samples * 2);
buffer.write('RIFF', 0);
buffer.writeUInt32LE(buffer.length - 8, 4);
buffer.write('WAVEfmt ', 8);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(1, 22);
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(sampleRate * 2, 28);
buffer.writeUInt16LE(2, 32);
buffer.writeUInt16LE(16, 34);
buffer.write('data', 36);
buffer.writeUInt32LE(samples * 2, 40);
const notes = [[0,523.25],[0.1,659.25],[0.19,783.99],[0.32,1046.50]];
for (let i = 0; i < samples; i++) {
  let volume = 0;
  for (const [start, pitch] of notes) {
    const time = i / sampleRate - start;
    if (time < 0 || time > .52) continue;
    const fade = Math.min(1,time/.014) * Math.exp(-time*8) * Math.min(1,(.52-time)/.032);
    const phase = 2*Math.PI*pitch*time;
    volume += fade * (.15*Math.sin(phase) + .032*Math.sin(2*phase) + .012*Math.sin(3*phase));
  }
  buffer.writeInt16LE(Math.round(Math.max(-1,Math.min(1,volume))*32767),44+i*2);
}
fs.writeFileSync(path.join(__dirname,'assets','celebrate.wav'),buffer);
