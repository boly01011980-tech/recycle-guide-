
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
    initializeAppCheck,
   ReCaptchaV3Provider
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app-check.js";

import {
    getAI,
    getGenerativeModel,
    GoogleAIBackend
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-ai.js";

const firebaseConfig = {
    apiKey: "AIzaSyAWDJIJrvEGLBVI7mjvPXdQTesOZLUa6ao",
    authDomain: "re-earth-87b1e.firebaseapp.com",
    projectId: "re-earth-87b1e",
    storageBucket: "re-earth-87b1e.firebasestorage.app",
    messagingSenderId: "957214169628",
    appId: "1:957214169628:web:d47cf6d42ea5221dd15dd9",
    measurementId: "G-RNWS4HBM06"
};

const app = initializeApp(firebaseConfig);

// App Check Debug Mode



const appCheck = initializeAppCheck(app, {
    provider: new ReCaptchaV3Provider(
        "6LfJYUkuAAAAAGFw-FesFfiuR7CG5CyuetBIYBa4"
    ),
    isTokenAutoRefreshEnabled: true
});

const ai = getAI(app, {
    backend: new GoogleAIBackend()
});

const model = getGenerativeModel(ai, { model: "gemini-3.5-flash-lite" })

console.log("Firebase connected successfully!");
console.log("Gemini AI ready!");

export { app, model };