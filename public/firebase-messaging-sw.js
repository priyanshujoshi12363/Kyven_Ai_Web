importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAQb0WIcTjH1gL2-nBH9p9agavP-sO1hdk",
  authDomain: "kyvenai.firebaseapp.com",
  projectId: "kyvenai",
  messagingSenderId: "12345678394677193275",
  appId: "1:394677193275:web:715a2c3c5798e56d0cea1e"
});

const messaging = firebase.messaging();