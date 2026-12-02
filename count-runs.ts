export function countRuns(bits: string): Array<{ bit: string; count: number}> {
    let currentBit= ""
    let count = 0
    const runs = []

    for(let i = 0; i < bits.length; i++) {
        const bit: string = bits[i];
        if (bit === currentBit ) {
            count = count + 1;
        } else {
            if(count > 0) {
                runs.push({ bit: currentBit,count: count });
            }
            currentBit = bit;
            count = 1;
        }
    }
    if (count > 0) {
        runs.push({ bit: currentBit, count: count});
    }

    return runs;
}