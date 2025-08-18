import { initializeApp } from "firebase/app";
import { getAuth,createUserWithEmailAndPassword ,signInWithEmailAndPassword, signOut} from "firebase/auth";
import { getFirestore,addDoc,collection } from "firebase/firestore";
import { toast } from "react-toastify";




const firebaseConfig = {
  apiKey: "AIzaSyC0-qjR-ZiVJJSMM2vYCQuZR0dODi5iLUM",
  authDomain: "netflix-clone-c389c.firebaseapp.com",
  projectId: "netflix-clone-c389c",
  storageBucket: "netflix-clone-c389c.firebasestorage.app",
  messagingSenderId: "379224824849",
  appId: "1:379224824849:web:4bf3cfbab8b657a833e5b0"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name,email,password)=>{
    try{
        const response = await createUserWithEmailAndPassword(auth,email,password);
        const user = response.user;
        await addDoc(collection(db,"user"),{
            uid: user.uid,
            name, 
            authProvider: "local",
            email,
        }) 
    }catch(error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}
const login = async(email, password)=>{
    try{
        await signInWithEmailAndPassword(auth,email,password);     
    }catch(error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const logout = async()=>{
    signOut(auth);
}
export{auth,db,login,logout,signup};