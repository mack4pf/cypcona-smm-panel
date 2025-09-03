// initializeServicesAdmin.js
const admin = require('firebase-admin');

// Initialize Firebase Admin with service account
// Download service account key from Firebase Console > Project Settings > Service Accounts
const serviceAccount = require('./serviceAccountKey.json'); // You need to download this

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: `https://${serviceAccount.project_id}.firebaseio.com`
});

const db = admin.firestore();

const services = [
  {
    name: "TikTok Followers",
    category: "tiktok",
    description: "High-quality TikTok followers from real accounts",
    minQuantity: 50,
    maxQuantity: 10000,
    rate: 2500,
    enabled: true,
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    name: "TikTok Likes",
    category: "tiktok",
    description: "Premium TikTok likes for your videos",
    minQuantity: 100,
    maxQuantity: 50000,
    rate: 1500,
    enabled: true,
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    name: "Instagram Followers",
    category: "instagram",
    description: "Real Instagram followers with guaranteed retention",
    minQuantity: 100,
    maxQuantity: 20000,
    rate: 3000,
    enabled: true,
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  }
];

async function initializeServices() {
  try {
    console.log("Starting services initialization with Admin SDK...");
    
    const batch = db.batch();
    const servicesRef = db.collection('services');
    
    services.forEach(service => {
      const docRef = servicesRef.doc(); // Auto-generated ID
      batch.set(docRef, service);
    });
    
    await batch.commit();
    
    console.log("✅ All services initialized successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error initializing services:", error);
    process.exit(1);
  }
}

initializeServices();