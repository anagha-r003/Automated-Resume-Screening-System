import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
	apiKey: "AIzaSyD7abdZOYJhX2jizDxGZ6j5rlatfgktx04",
  authDomain: "database-53eb3.firebaseapp.com",
  databaseURL: "https://database-53eb3-default-rtdb.firebaseio.com",
  projectId: "database-53eb3",
  storageBucket: "database-53eb3.firebasestorage.app",
  messagingSenderId: "1091322206517",
  appId: "1:1091322206517:web:a06989325d6dd57def547c",
  measurementId: "G-2Y163DBVF2"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
export {database };
