import { observer } from "mobx-react";
import React, { useState } from "react";
import { useNavigate } from 'react-router';
import signupStore from "~/store/signUpStore";
import jwtStore from "~/store/jwtStore";

const SignUp = observer(function () {
  const store = signupStore;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirm_password: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // prevent page reload

    store.setSubmitAllAtOnce(formData);
    await store.PerformSignUp();

    if (store.access_token) {
      // persist using unified jwtStore key
      jwtStore.setJwtToken(store.access_token);

      console.log("Signup successful. JWT:", store.access_token);
      navigate("/", { replace: true });
    } else {
      console.log("Signup failed:", store.error);
    }
  };

  return (
    <div className="flex h-screen flex-col justify-center items-center">
      <div className="flex flex-col px-6 py-12 lg:px-8 bg-gray-900 max-w-lg w-full rounded-lg">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img src="/logo-img.png" alt="Your Company" className="mx-auto h-10 w-auto" />
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-200">Username</label>
              <input
                id="username"
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="block w-full rounded-md border p-2"
              />
            </div>

            <div>
              <label htmlFor="first_name" className="block text-sm font-medium text-gray-200">First Name</label>
              <input
                id="first_name"
                type="text"
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                className="block w-full rounded-md border p-2"
              />
            </div>

            <div>
              <label htmlFor="last_name" className="block text-sm font-medium text-gray-200">Last Name</label>
              <input
                id="last_name"
                type="text"
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                className="block w-full rounded-md border p-2"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-200">Email</label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="block w-full rounded-md border p-2"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-200">Password</label>
              <input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="block w-full rounded-md border p-2"
              />
            </div>

            <div>
              <label htmlFor="confirm_password" className="block text-sm font-medium text-gray-200">Confirm Password</label>
              <input
                id="confirm_password"
                type="password"
                value={formData.confirm_password}
                onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
                className="block w-full rounded-md border p-2"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-indigo-600 text-white rounded-md"
              disabled={store.isLoading}
            >
              {store.isLoading ? "Signing up..." : "Sign Up"}
            </button>

            {store.error && <p className="text-red-500 text-sm">{store.error}</p>}
          </form>
        </div>
      </div>
    </div>
  );
});

export default SignUp;
