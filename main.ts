// Rubik's Cube solver: answers every instance of a set in one run.
// Reads /input/<id>/cube.txt (a 54-letter facelet string) and writes
// /output/<id>/solution.txt (moves separated by spaces) for each instance.
// MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR override the directories, as the kit's
// starter does, so the kit's local grader can run it on the practice set.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { moveName, solveAll } from './solver.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const cubes = [];
for (const id of readdirSync(I).sort()) {
  try {
    cubes.push({ id, facelets: readFileSync(join(I, id, 'cube.txt'), 'utf8').trim() });
  } catch {
    cubes.push({ id, facelets: '' });
  }
}

const results = solveAll(cubes);
for (const { id, moves } of results) {
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n', 'utf8');
}
