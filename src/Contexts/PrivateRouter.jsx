import React, { useContext } from 'react';
import { AuthContext } from './AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRouter = ({ children }) => {
    const location = useLocation();
    const { user, loading } = useContext(AuthContext);
    if (loading) {
        return
    }
    if (user) {
        return children
    }

    return <Navigate to="/signIn" state={{ from: location }} replace></Navigate>
};

export default PrivateRouter;