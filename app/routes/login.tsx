import { set } from 'mobx';
import { observer } from 'mobx-react';
import React from 'react'
import { useNavigate, Link } from 'react-router';
import Spinner from '~/components/common/spinner';
import useLocalStorage from '~/hooks/useLocalStorage';
import jwtStore from '~/store/jwtStore';
import loginStore from '~/store/loginStore';

const Login = observer(function () {
    const store = loginStore;
    const tokenStore = jwtStore;

    const [jwtToken, setJwtToken] = useLocalStorage('at', '');
    const navigate = useNavigate();


    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        store.setEmail(e.target.value);
    }
    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        store.setPassword(e.target.value);
    };
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); 
        
        await store.performLogin();

        if (store.jwtToken) {
            // Navigate or show success
            setJwtToken(store.jwtToken);
            tokenStore.setJwtToken(store.jwtToken);
            console.log("Login successful. JWT:", store.jwtToken);
            navigate("/", { replace: true });
        } else {
            console.log("Login failed:", store.error);
        }

        
    };

    return (
        <div className="flex h-screen flex-col justify-center items-center">
            <div className="flex flex-col px-6 py-12 lg:px-8 bg-gray-900 max-w-lg w-full rounded-lg">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <img src="/logo-img.png?color=indigo&shade=600" alt="Your Company" className="mx-auto h-10 w-auto" />

                </div>
                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm/6 font-medium text-gray-200">Email</label>
                            <div className="mt-2">
                                <input id="email" type="email" name="email" required autoComplete="email" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-700 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" value={store.email} onChange={handleEmailChange} />
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="block text-sm/6 font-medium text-gray-200">Password</label>
                            </div>
                            <div className="mt-2">
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    required
                                    autoComplete="current-password"
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-700 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                    value={store.password}
                                    onChange={handlePasswordChange}
                                />
                            </div>
                        </div>
                        <div className="pt-2">
                            {
                                <button 
                                type="submit" 
                                 className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 mb-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                disabled={store.isLoading}
                                >
                                    {store.isLoading ? <Spinner /> : "Login"}
                                </button>
                            }   
                            <p className="text-center text-sm text-gray-300">
                                Don't have an account?{' '}
                                <Link to="/signup" className="text-indigo-400 hover:text-indigo-300 font-medium">Create account</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>

        </div>
    )
})

export default Login;