// 1. ඔයාගේ Firebase Config එක මෙතනට දාන්න (ඔයා සේව් කරගත්ත එක)
const firebaseConfig = {
    apiKey: "AIzaSyBH7FwX_vqWpRTHvwl8DS0vKYYbGTq7gaI",
  authDomain: "chrome-extension-39f81.firebaseapp.com",
  databaseURL: "https://chrome-extension-39f81-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "chrome-extension-39f81",
  storageBucket: "chrome-extension-39f81.firebasestorage.app",
  messagingSenderId: "816615928708",
  appId: "1:816615928708:web:1a89f8016dd2122a71e3d1",
};

// Firebase පටන් ගැනීම
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// 2. URL එකෙන් Session ID එක ගැනීම (මේක QR කෝඩ් එකෙන් තමයි එන්නේ)
const urlParams = new URLSearchParams(window.location.search);
const sessionId = urlParams.get('session');

// 3. ෆොටෝ එක අප්ලෝඩ් කිරීමේ ක්‍රියාවලිය
document.getElementById('fileInput').addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (!file) return;

    const statusText = document.getElementById('status');
    statusText.innerText = "Uploading... කරුණාකර රැඳී සිටින්න ⏳";
    statusText.style.color = "blue";

    // ෆොටෝ එක Text (Base64) එකක් විදිහට හරවලා Database එකට දානවා
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64Image = e.target.result; 

        if (sessionId) {
            // Database එකේ 'uploads/ID' කියන තැනට සේව් කරනවා
            database.ref('uploads/' + sessionId).set({
                imageUrl: base64Image,
                timestamp: Date.now()
            }).then(() => {
                statusText.innerText = "✅ Upload Successful! දැන් PC එක බලන්න.";
                statusText.style.color = "green";
            }).catch((error) => {
                statusText.innerText = "❌ Error: " + error.message;
                statusText.style.color = "red";
            });
        } else {
            statusText.innerText = "⚠️ Session ID එකක් නැහැ! කරුණාකර PC එකේ QR කෝඩ් එකෙන් ස්කෑන් කරලා එන්න.";
            statusText.style.color = "orange";
        }
    };
    
    // ෆොටෝ එක කියවීම පටන් ගන්නවා
    reader.readAsDataURL(file);
});