import jwt from 'jsonwebtoken';
export function generateJwtToken(payload, secret, expiresIn) {
    const options = {};
    if (expiresIn !== undefined) {
        options.expiresIn = expiresIn;
    }
    return jwt.sign(payload, secret, options);
}
export function verifyJwtToken(token, secret) {
    try {
        return jwt.verify(token, secret);
    }
    catch {
        return null;
    }
}
export function decodeJwtToken(token) {
    try {
        return jwt.decode(token);
    }
    catch {
        throw new Error('Invalid token');
    }
}
//# sourceMappingURL=jwt_token_utils.js.map