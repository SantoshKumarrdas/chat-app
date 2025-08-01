import { createContext, useContext } from "react";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useEffect } from "react";
import { io } from "socket.io-client";
const backendUrl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendUrl;
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [token,setToken ]=useState(localStorage.getItem("token"))
    const [authUser,setauthUser]=useState(null);
    const [onlineUsers,setonlineUsers]=useState([]);
    const [socket,setSocket]=useState(null);
    const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
    const [authLoading, setAuthLoading] = useState(true);
    const checkAuth = async () => {
  try {
    const { data } = await axios.get("/api/auth/check");
    if (data.success) {
      setauthUser(data.user);
      connectSocket(data.user);
    }
  } catch (error) {
    console.log("Auth check failed", error);
  } finally {
    setAuthLoading(false);
  }
};
    // Login
    const login = async(state,credentials)=>{
        try {
            const {data}=await axios.post(`/api/auth/${state}`,credentials);
            if(data.success){
                setauthUser(data.userData);
                connectSocket(data.userData);
                axios.defaults.headers.common["token"]=data.token;
                setToken(data.token);
                localStorage.setItem("token",data.token);
                toast.success(data.message);
            }else{
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message)
        }
    }
    // Logout
   const logout = async () => {
  localStorage.removeItem("token");
  setToken(null);
  setauthUser(null);
  setonlineUsers([]);
  axios.defaults.headers.common["token"] = null;
  if (socket) {
    socket.disconnect();
  }
  toast.success("Logged out successfully");
};
    // Update profile
   const updateProfile = async (body) => {
  try {
    setIsUpdatingProfile(true);
    const { data } = await axios.put("/api/auth/update-profile", body);
    if (data.success) {
      setauthUser(data.user);
      toast.success("Profile updated successfully");
    }
  } catch (error) {
    toast.error(error.message);
  } finally {
    setIsUpdatingProfile(false);
  }
};

    const connectSocket = (userData) => {
  if (!userData || socket?.connected) return;

  const newSocket = io(backendUrl, {
    query: { userId: userData._id },
  });

  newSocket.connect();
  setSocket(newSocket);

  newSocket.on("getOnlineUsers", (userIds) => {
    setonlineUsers(userIds);
  });
};
    useEffect(() => {
  if (token) {
    axios.defaults.headers.common["token"] = token;
  }
  checkAuth();
}, []); 
  const value = {
     axios,
     authUser,
     authLoading,
     onlineUsers,
     socket,
     login,
     logout,
     updateProfile,
     isUpdatingProfile
  }
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
