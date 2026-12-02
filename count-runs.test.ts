import { expect, test } from 'vitest';
import { countRuns } from './count-runs';
test('counts consecutive bits in input order', () => {
    expect(countRuns('111001')).toEqual([
        { bit: '1', count: 3 },
        { bit: '0', count: 2 },
        { bit: '1', count: 1 },
    ]);
});

test('counts consecutive bits "0000" as count 4', () => {
    expect(countRuns('0000')).toEqual([
        { bit: '0', count: 4 },
    ]);
});

test('counts four runs of length one, in order of 1,0,1,0', () => {
    expect(countRuns('1010')).toEqual([
        { bit: '1', count: 1 },
        { bit: '0', count: 1 },
        { bit: '1', count: 1 },
        { bit: '0', count: 1 },
    ]);
});

test('counts consecutive bits "1" as count 1', () => {
    expect(countRuns('1')).toEqual([
        { bit: '1', count: 1 },
    ]);
});

test('counts consecutive bits "" as count 0', () => {
    expect(countRuns('')).toEqual([]);
});