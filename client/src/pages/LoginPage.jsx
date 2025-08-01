import React, { useState, useContext } from 'react';
import assets from '../assets/assets';
import { AuthContext } from '../../context/AuthContext';

const LoginPage = () => {
  const [currState, setCurrState] = useState("Sign up");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [isDataSubmitted, setIsDataSubmitted] = useState(false);
  const { login } = useContext(AuthContext);
  

  const onSubmitHandler = (event) => {
    event.preventDefault();

    if (currState === "Sign up" && !isDataSubmitted) {
      setIsDataSubmitted(true);
      return;
    }

    login(currState === "Sign up" ? 'signup' : 'login', {
      fullName,
      email,
      password,
      bio,
    });
  };

  return (
    <div className='min-h-screen bg-cover bg-center flex items-center '>
      <div className='ml-9 sm:ml-10 md:ml-20 lg:ml-32 flex flex-col items-end gap-6 w-[min(90%,400px)]'>

        {/* <img src={assets.logo_big} alt="Logo" className='w-[min(30vw,250px)]' /> */}

        {/* -------- right -------- */}
        <form
          className='border-2 flex items-center justify-center bg-white/8 text-white w-100 border-gray-500 p-6 flex-col gap-6 rounded-lg shadow-lg'
          onSubmit={onSubmitHandler}
        >
          <h2 className='font-medium text-2xl flex justify-between items-center'>
            {currState}
            {isDataSubmitted && (
              <img
                onClick={() => setIsDataSubmitted(false)}
                src={assets.arrow_icon}
                alt="Back"
                className='w-5 cursor-pointer'
              />
            )}
          </h2>

          {currState === "Sign up" && !isDataSubmitted && (
            <input
              onChange={(e) => setFullName(e.target.value)}
              value={fullName}
              type="text"
              className="p-2 border border-gray-300 w-full rounded-md focus:outline-none"
              placeholder="Full Name"
              required
            />
          )}

          {!isDataSubmitted && (
            <>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                className="p-2 border border-gray-300 rounded-md w-full focus:outline-none"
                placeholder="Email"
                required
              />
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                className="p-2 border border-gray-300 rounded-md w-full focus:outline-none"
                placeholder="Password"
                required
              />
              {currState === "Sign up" && (
                <input
                  onChange={(e) => setBio(e.target.value)}
                  value={bio}
                  type="text"
                  className="p-2 border border-gray-300 rounded-md w-full focus:outline-none"
                  placeholder="Short Bio"
                />
              )}
              <div className='flex items-center gap-2 text-sm  text-gray-500'>
                <input type="checkbox" />
                <p>Agree to the terms of use & privacy policy.</p>
              </div>
            </>
          )}

          {/* ✅ Submit Button */}
          <button
            type="submit"
            className="bg-violet-500 text-white py-2 w-full cursor-pointer rounded-md hover:bg-violet-600 transition duration-300"
          >
            {currState === "Sign up" && !isDataSubmitted ? "Create an account" : currState}
          </button>

          <div className='flex flex-col gap-2'>
            {currState === "Sign up" ? (
              <p className='text-sm text-gray-300'>
                Already have an account?{" "}
                <span
                  onClick={() => {
                    setCurrState("Login");
                    setIsDataSubmitted(false);
                  }}
                  className='font-medium text-white cursor-pointer'
                >
                  Login here
                </span>
              </p>
            ) : (
              <p className='text-sm  text-gray-600'>
                Create an account{" "}
                <span
                  onClick={() => {
                    setCurrState("Sign up");
                    setIsDataSubmitted(false);
                  }}
                  className='font-medium text-violet-500 cursor-pointer'
                >
                  
                  Click here
                </span>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
