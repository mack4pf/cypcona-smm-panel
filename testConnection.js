// testConnection.js
const { initializeApp } = require("firebase/app");
const { getFirestore, doc, getDoc } = require("firebase/firestore");

const firebaseConfig = {
 apiKey: "AIzaSyAUtObYGRjim6t4dcjxYpi-uhkDKcOg9SQ",
  authDomain: "cypconasmm.firebaseapp.com",
  projectId: "cypconasmm",
  storageBucket: "cypconasmm.firebasestorage.app",
  messagingSenderId: "87687056267",
  appId: "1:87687056267:web:499b3df681c722ef60fd8e",
  measurementId: "G-R8SFN4ZXP1"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Test connection by trying to read a non-existent document
async function testConnection() {
  try {
    console.log("Testing Firebase connection...");
    const testDoc = await getDoc(doc(db, "test", "test"));
    console.log("✅ Firebase connection successful!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Firebase connection failed:", error.message);
    process.exit(1);
  }
}

testConnection();