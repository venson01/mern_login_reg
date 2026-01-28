import axios from "axios";
import React, { useState } from "react";
import { backendUrl } from "./App"; // Import the backend URL from the App component to use for API calls
import { toast } from "react-toastify"; // Import toast notification library for displaying success/error messages

// Define the Login component as a functional component that receives setToken as a prop
const Login = ({ setToken }) => {
   const [currentState, setCurrentState] = useState("Login"); // State to track whether the user is in "Login" or "Sign Up" mode

  const [name, setName] = useState("");   // State to store the user's name input value

  const [email, setEmail] = useState(""); // State to store the user's email input value

  const [password, setPassword] = useState(""); // State to store the user's password input value

  // Async function to handle form submission (both login and sign up)
  const handleFormSubmission = async (event) => {
    
    event.preventDefault(); // Prevent the default form submission behavior

    // Try block to handle the form submission with error handling
    try {
      // Check if the current state is "Sign Up"
      if (currentState === "Sign Up") {
        
        const response = await axios.post(backendUrl + "/api/user/register", { // Send a POST request to the backend register endpoint with name, email, and password
          name,
          email,
          password,
        });
        // Check if the registration was successful
        if (response.data.success) {
          // Store the authentication token received from the backend
          setToken(response.data.token);
          
          toast.success(response.data.message); // Display a success notification to the user

        } else {
          toast.error(response.data.message); // Display an error notification if registration failed
        }
      } else {
       
        const response = await axios.post(backendUrl + "/api/user/login", {  // Send a POST request to the backend login endpoint with email and password
          email,
          password,
        });
        // Check if the login was successful
        if (response.data.success) {
          
          setToken(response.data.token); // Store the authentication token received from the backend
          
          toast.success(response.data.message); // Display a success notification to the user
        } else {
          
          toast.error(response.data.message); // Display an error notification if login failed
        }
      }
    } catch {
      
      console.log(error); // Log any errors that occur during the request
      
      toast.error(error.message); // Display the error message to the user`
    }
  };

  // Return the JSX structure for the Login component
  return (
    // Main container div with flexbox centering and blue background that spans full viewport height
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <form
        onSubmit={handleFormSubmission}
        className="bg-white w-full max-w-md mx-auto mt-10 p-8 rounded-2xl shadow-lg space-y-6"
      >
       
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800">{currentState}</p>
        </div>
        
        {currentState === "Login" ? null : (
          // Text input field for user's name with controlled component pattern
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500"
          />
        )}
       
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="required w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500"
        />
        
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500"
        />

        <div className="flex justify-between text-sm text-blue-600">
          
          <p className="cursor-pointer hover:underline">Forgot password</p>
          {
            // If in Login mode, show "Create account" link
            currentState === "Login" ? (
              // Link to switch to Sign Up mode
              <p
                className="cursor-pointer hover:underline"
                onClick={() => setCurrentState("Sign Up")}
              >
                {" "} 
                Create account
              </p>
            ) : (
              // Link to switch back to Login mode
              <p
                className="cursor-pointer hover:underline"
                onClick={() => setCurrentState("Login")}
              >
                Login Here
              </p>
            )
          }
        </div>
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-800 text-white font-semibold py-3 rounded-md transition duration-300"
        >
          {currentState === "Login" ? "Sign In" : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

// Export the Login component as the default export for use in other modules
export default Login;
