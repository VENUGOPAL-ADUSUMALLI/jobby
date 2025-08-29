import React, { useEffect, useRef } from 'react';
import { useLocation, Outlet, useNavigate } from 'react-router';
import useAuth from '../hooks/useAuth';
import { observer } from 'mobx-react';
import jwtStore from '~/store/jwtStore';

const LOGIN_ROUTE = "/login";
const HOME_ROUTE = "/";
const SIGNUP_ROUTE = "/signup";

const AuthLayout = observer(function ({ children }: { children: React.ReactNode }) {
    const isAuthenticated = jwtStore.isAuthenticated;
    const { pathname } = useLocation();
    const navigate = useNavigate();


    // Initialize auth state once
    useEffect(() => {
        jwtStore.initStore();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Handle redirects when auth state or pathname changes
    useEffect(() => {
        if (isAuthenticated === null) return; // wait for auth status

        // If authenticated and on login or signup, go home
        if (isAuthenticated && (pathname === LOGIN_ROUTE || pathname === SIGNUP_ROUTE)) {
            navigate(HOME_ROUTE, { replace: true });
            return;
        }

        // If not authenticated and not on a public route, go to login
        const isOnPublicRoute = pathname === LOGIN_ROUTE || pathname === SIGNUP_ROUTE;
        if (!isAuthenticated && !isOnPublicRoute) {
            if (pathname !== LOGIN_ROUTE) {
                navigate(LOGIN_ROUTE, { replace: true });
            }
        }
    }, [isAuthenticated, pathname, navigate]);

    if (isAuthenticated === null) {
        return null;
    }

    return <Outlet />;
})

export default AuthLayout;
