// This file contains logic to securely authenticate with Google Sheets API
// using a service account and append data.
// WARNING: Including service account credentials directly in client-side code is
// highly insecure and not recommended for production environments. This is implemented
// this way based on the specific request and constraints of the current environment.
// A backend (e.g., a serverless function) should be used to handle this securely.

const SPREADSHEET_ID = "1_C97AvWRAT53XnhwBZY4Uo-lCzYOFiyXVOfO_40ilu4";
const CLIENT_EMAIL = "budget-sheet-api@storied-visitor-474820-s1.iam.gserviceaccount.com";
const PRIVATE_KEY = "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCdX+MdzEuVku4G\n2ZWjbpn2oxxBmsZop9Idu+YU2sA4PcI6NIYtXaLzVca9vqURqvxgcBs4ghjW9fW4\nRjuBHF3BScteCY+c3GexlP4zCarZm3whF3b9WffJDl9qec/UXgYLOKqbE6XVGhz8\n6Z399mH7bUBCFucTnpPXMuI/eGYh0zsBHLmS2GcUhrs0BzI4r5Bc7hoob/gm1b19\nW8YWtw1Rki4uXfdbKeb0OFh2HrAYeTpQpoUa10nu3clGRl6Iw+uZZvV76hrfhKHN\nYxh64xTWs8vVaK+C15J2MsaxEX7ANp9U7qb3H/jnH71SJcznUxDRD6KQvZqwz2V3\nflmCW1HxAgMBAAECggEAD4dWZwqRW789jv352sBPX2udXmjaEpoarNXtYFnsdTA8\n4dbsdX4Dlfy9CVyON7XWROLTAMqvjkiDWE1P0k/c/XVdZJhPbDRAZCC2S4105xeF\nUlOZKWsu/M8XAa/m3sbvVDyhcv9nkeVLfnZD4XsmFHPljw/o+cHgRzANbKNh+ozQ\nQzcqp9Gl1q6m86HfkPV945Rc949Fo2NMFWawsWD7bQIuvMeG5zhcFihzE2JgPamR\nKzD6C61ttvofjj4Jmuyd2mrwnLiGI9UzPHBBl00APxypuEohZYIT0etFy+7CfII/\ny9Mpchgy03Vpj6sxzSb0owNXyc88s9U/03LdvXc3dQKBgQDb3aJWv6WjMm/5YiXU\nzvf8tCDJy775PhQSoK/QK0GTZanDVS3A82rQvNP0TVHclHGHhnM1uGMulN06+vZp\n/O8wDLRcUW6EgpA9kjJ4YPG9vpYgXSlPOiX+OJVjlVupVBB9RtKi2kOk3XmiiavJ\n19TCqljoiyoEhkHdPnHoPtHizQKBgQC3PRLuIfRrSz4XbPW8CGZXFBAvQqnNhyCZ\nNUvjjHFgd6VoDJJkKH7fzZ0rcpAOF+Ayd8Y36ch7LQmhQHi+9Of9m/d4A+jc+3fC\nNycBKqyvM2UfDluiSj0UuxANdpmfBOV8LqHFLcnQhedDpMnhUY3aAPzxOFD4jB4C\nSCnMeCPTtQKBgQCU7YPRDu+7o6aFXh4SED+aRMkQ55nsakhedcmhUCuTFAHx9fiQ\nAlIQIlfP26/fog1kp4XSlZtZKizQjr3q/RFnkrN49Q/PYkEh862MLN6SkE5Qjco1\niEXD9b/7PGhiQjcJJLf45696NSr3FhnvFutfENQ4cEt91RM4MdwmXKb+4QKBgEYV\nW+osnnlzG9qF2C8E32+qws3wp1Vuu28dzVrI2oxU9rSnKk6Yln4u/FAjzyk0xJFI\n8k1sYzuJbEd6izQuI5UCVFJY3HW40IM96PMvSUDxXVnVegLGdjo5mdgsZnFFxCgN\nBd6OtsPEk0FyA6zkLmcVPaldKssFfGzPAP2tbbaJAoGBAL+7WOkC6+bLX1iRmLi1\n5oByoibkvFBDjzvLOuBXgQHsaVZR439bP7WLdfxOAX/t2lTG8BdCCeF7JMEuVMJ8\nSyZ8eLtBi1lgA5HaWwLCtKJsZLKRfZr/NfzhOHYjYYqrWmi4oF4KX9GTYtze1q74\nyVjR7PitBsscxKOW5OZm6juD\n-----END PRIVATE KEY-----\n".replace(/\\n/g, '\n');


// --- JWT and Authentication Logic ---

const base64ToArrayBuffer = (b64: string) => {
    const byteString = atob(b64);
    const byteArray = new Uint8Array(byteString.length);
    for (let i = 0; i < byteString.length; i++) {
        byteArray[i] = byteString.charCodeAt(i);
    }
    return byteArray;
};

const importPrivateKey = async (pem: string) => {
    const pemHeader = "-----BEGIN PRIVATE KEY-----";
    const pemFooter = "-----END PRIVATE KEY-----";
    const pemContents = pem.replace(pemHeader, "").replace(pemFooter, "").replace(/\s/g, "");
    const binaryDer = base64ToArrayBuffer(pemContents);
    return crypto.subtle.importKey("pkcs8", binaryDer, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, true, ["sign"]);
};

const base64UrlEncode = (data: string | ArrayBuffer) => {
    const base64 = typeof data === 'string' ? btoa(data) : btoa(String.fromCharCode(...new Uint8Array(data)));
    return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
};

const getAccessToken = async (clientEmail: string, privateKeyPem: string): Promise<string> => {
    const scope = "https://www.googleapis.com/auth/spreadsheets";
    const aud = "https://oauth2.googleapis.com/token";
    const now = Math.floor(Date.now() / 1000);
    const expiry = now + 3600;

    const header = { alg: "RS256", typ: "JWT" };
    const claimSet = { iss: clientEmail, scope, aud, exp: expiry, iat: now };

    const encodedHeader = base64UrlEncode(JSON.stringify(header));
    const encodedClaimSet = base64UrlEncode(JSON.stringify(claimSet));

    const signatureInput = `${encodedHeader}.${encodedClaimSet}`;
    const key = await importPrivateKey(privateKeyPem);
    const encoder = new TextEncoder();
    const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, encoder.encode(signatureInput));
    const encodedSignature = base64UrlEncode(signature);
    
    const jwt = `${signatureInput}.${encodedSignature}`;

    const response = await fetch(aud, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
    });

    const tokenData = await response.json();
    if (!response.ok) {
        throw new Error(`Failed to fetch access token: ${tokenData.error_description || response.statusText}`);
    }
    return tokenData.access_token;
};

// --- Google Sheets API Logic ---

interface LogData {
    email: string;
    studied: boolean;
    solved: boolean;
    difficulty: string;
}

export const appendToSheet = async (data: LogData) => {
    const accessToken = await getAccessToken(CLIENT_EMAIL, PRIVATE_KEY);

    const range = "Sheet1!A1:E1";
    const valueInputOption = "USER_ENTERED";
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${range}:append?valueInputOption=${valueInputOption}`;

    const timestamp = new Date().toISOString();
    const rowValues = [timestamp, data.email, data.studied, data.solved, data.solved ? data.difficulty : ''];

    const body = { values: [rowValues] };

    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Google Sheets API Error: ${errorData.error.message || 'Unknown error'}`);
    }

    return response.json();
};
