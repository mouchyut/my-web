import React from "react";

const createForm= async(FormData:FormData)=>{
  'use server'
  const email=FormData.get('email')
  const password=FormData.get('password')
  console.log('Helloooooo!!!!!',email)
  console.log('Helloooooo!!!!!',password)
}
const FormPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form className="w-full max-w-md bg-white p-8 shadow-md border border-gray-200" action={createForm}>
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-6">
          Sign In
        </h2>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            name="email"
            className="w-full h-10 px-3 border border-gray-300 outline-none focus:border-gray-600"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            className="w-full h-10 px-3 border border-gray-300 outline-none focus:border-gray-600"
          />
        </div>

        {/* Options */}
        <div className="flex items-center justify-between mb-6 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-gray-700" />
            Remember me
          </label>

          <a href="#" className="text-gray-600 hover:underline">
            Forgot password?
          </a>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full h-10 bg-green-600 text-white font-medium hover:bg-green-700 transition"
        >
          Sign In
        </button>
      </form>
    </div>
  );
};

export default FormPage;
