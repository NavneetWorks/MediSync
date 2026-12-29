import admin from 'firebase-admin'
import fs from 'fs'
import path from 'path'

function loadServiceAccount(): admin.ServiceAccount {
    if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
        return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON) as admin.ServiceAccount
    }
    const candidates = [
        path.resolve(process.cwd(), 'firebase-admin-key.json'),
        path.resolve(__dirname, '../../firebase-admin-key.json'),
        '/etc/secrets/firebase-admin-key.json',
    ]
    for (const filePath of candidates) {
        if (fs.existsSync(filePath)) {
            return JSON.parse(fs.readFileSync(filePath, 'utf8')) as admin.ServiceAccount
        }
    }
    throw new Error(
        'Firebase credentials not found. Set FIREBASE_SERVICE_ACCOUNT_JSON env var or upload firebase-admin-key.json as a secret file.'
    )
}

admin.initializeApp({
    credential: admin.credential.cert(loadServiceAccount())
})

export const firebaseAuth = admin.auth()
export const firebaseMessaging = admin.messaging()
