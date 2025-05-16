import { auth, firestore } from "../config/firebase";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import React, {
  useState,
  useEffect,
  createContext,
  useContext,
  useReducer,
} from "react";

const AuthContext = createContext();

const initialState = { isAuth: false, user: {} };

//  action = (type, payload)
const reducer = (state, { type, payload }) => {
  switch (type) {
    case "SET_LOGGED_IN":
      return { ...state, isAuth: true, user: payload.user };
    case "SET_LOGGED_OUT":
      return initialState;
    default:
      return state;
  }
};

const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [isAppLoading, setIsAppLoading] = useState(true);

  useEffect(() => {
    // This code comes from (Manage User) ->>- (Get the currently signed-in user)
    // This code is used to ensure that the user is already signed in or not.
    onAuthStateChanged(auth, (user) => {
      if (user) {
        readUserProfile(user);
        // ...
        dispatch({ type: "SET_LOGGED_IN", payload: { user } });
      } else {
        dispatch({ type: "SET_LOGGED_OUT" });
        console.log("User is't logged in.");
      }
    });
    setIsAppLoading(false);
  }, []);

  //   This code comes from (Cloud Firestore >> Read Data >> Get Data >> Get a document)
  // This code is used to get a data for single document.
  const readUserProfile = async (user) => {
    const docRef = doc(firestore, "users", user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const user = docSnap.data();
      dispatch({ type: "SET_LOGGED_IN", payload: { user } });
    } else {
      // docSnap.data() will be undefined in this case
      console.log("No such document!");
    }
  };

  return (
    <AuthContext.Provider value={{ ...state, dispatch, isAppLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom Hook
export const useAuthContext = () => useContext(AuthContext);

export default AuthContextProvider;
