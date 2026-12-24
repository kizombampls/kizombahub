import{initializeApp}from'firebase/app';
import{getAuth,signInAnonymously,signInWithPopup,signInWithRedirect,GoogleAuthProvider,onAuthStateChanged,signOut}from'firebase/auth';
import{getFirestore,doc,collection,getDoc,getDocs,setDoc,deleteDoc,onSnapshot,writeBatch,serverTimestamp,arrayUnion}from'firebase/firestore';
import qrcode from'qrcode-generator';
export{initializeApp,getAuth,signInAnonymously,signInWithPopup,signInWithRedirect,GoogleAuthProvider,onAuthStateChanged,signOut,getFirestore,doc,collection,getDoc,getDocs,setDoc,deleteDoc,onSnapshot,writeBatch,serverTimestamp,arrayUnion,qrcode};
