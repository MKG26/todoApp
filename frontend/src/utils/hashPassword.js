import CryptoJS from "crypto-js";

// Cryptographic constants - DO NOT CHANGE after users are registered
// Changing these will invalidate all existing passwords
const HASH_ITERATIONS = parseInt(process.env.REACT_APP_HASH_ITERATIONS) || 10000;
const HASH_KEY_SIZE = parseInt(process.env.REACT_APP_HASH_KEY_SIZE) || 8; // 256 bits / 32 = 8

export const hashPassword = (password, username) => {
    const salt = username;

    const hash = CryptoJS.PBKDF2(password, salt, {
        keySize: HASH_KEY_SIZE, 
        iterations: HASH_ITERATIONS,
        hasher: CryptoJS.algo.SHA256 
    });

    return hash.toString(CryptoJS.enc.Hex);
}