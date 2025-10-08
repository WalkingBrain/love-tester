// Simple SHA256 implementation for demonstration purposes

function strToNumber(s) {
    // Convert string to SHA256 hex, then parse as int mod 10^8
    let hex = sha256(s);
    // parseInt can only handle up to 53-bit numbers, so take last 8 digits
    let num = parseInt(hex.slice(-8), 16);
    return num % 100000000;
}

function checkLove(name1, name2, seed = 0) {
    let hash1 = strToNumber(name1);
    let hash2 = strToNumber(name2);
    let combined = hash1 + hash2;

    seed = seed % 101;
    if (seed === 0) {
        seed = (hash1 * hash2) % 101;
    }

    let output = ((hash1 + hash2) % 101 + ((hash1 ^ hash2) % 101)) / 2 + seed;
    let integerOutput = Math.abs(Math.floor(output)) % 101;

    console.log({name1, name2, hash1, hash2, combined, seed, output, integerOutput});
    return integerOutput;
}
