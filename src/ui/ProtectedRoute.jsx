import { useNavigate } from "react-router-dom";
import { useUser } from "../features/Authentication/useUser";
import Skeletonn from "./Skeletonn";
import { useEffect } from "react";

function ProtectedRoute({ children }) {
    const navigate = useNavigate();
    //Load the user
    const { isLoading, isAuthenticated } = useUser(); 
    
    // if isLoading return Skeletonn
    
    useEffect(function () {
        if (!isAuthenticated && !isLoading) navigate("/login")
    }, [isAuthenticated, isLoading, navigate])
    
    if (isLoading) return <Skeletonn></Skeletonn>
    
    if (isAuthenticated) return children;
}

export default ProtectedRoute
