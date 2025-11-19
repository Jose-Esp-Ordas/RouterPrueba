import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from "../../firebase/config"

const AuthContext = createContext({ user: null })

export const Auth = () => {
  const [user, setUser] = useState(null)
  const [userRole, setUserRole] = useState(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const unsubscribe =onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        // Usuario ha iniciado sesión
        const userDoc = await getDoc(doc(db, "users", currentUser.uid))
        if (userDoc.exists()) {
          setUserRole(userDoc.data().role)
        }
        setUser(currentUser);
      } else {
        // Usuario ha cerrado sesión
        setUser(null);
        setUserRole(null)
      }
    })

    return () => unsubscribe()
  }, [])

  const register = async (email, password, role="user") => {
    try {
      setLoading(true)
      const  userCredential  = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", userCredential.user.uid), { 
        role,
        email: email,
        createdAt: new Date()
      });
      setUserRole(role)
      setLoading(false)

    } catch (error) {
      setError(error.message)
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      setLoading(true)
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      setLoading(false)
      setUserRole(userCredential.user.role)
    } catch (error) {
      setError(error.message)
      setUserRole(null)
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await signOut(auth)
      setUser(null)
      setUserRole(null)
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <AuthContext.Provider value={{ user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  return useContext(AuthContext)
}

export default Auth