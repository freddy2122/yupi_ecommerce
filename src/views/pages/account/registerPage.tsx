import React from "react";
import { NextPage } from "next";
import Link from "next/link";
// import Breadcrumb from "../../Containers/Breadcrumb";

const RegisterPage: NextPage = () => {
  return (
    <>
      {/* <Breadcrumb title="Register" parent="home" /> */}
      <section className="min-h-[calc(100vh-80px)] bg-gray-50">
        <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl grid-cols-1 items-stretch gap-0 px-4 py-10 lg:grid-cols-2 lg:px-6">
          {/* Left: big image */}
          <div className="hidden overflow-hidden rounded-3xl bg-gray-900 shadow-sm lg:block">
            <div className="relative h-full w-full">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2AWGUSb_i08oSalODBmSNzJ0hw_ogou59gA&s"
                alt="Shopping"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/35 via-black/10 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <h2 className="text-2xl font-semibold tracking-tight text-white">Create your account</h2>
                <p className="mt-2 text-sm text-white/80">Join us and start shopping smarter.</p>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex flex-col items-center text-center">
                 <Link href="/">
                    <img
                  src="/Detox-Health-Cap.png"
                  alt="Logo"
                  className="h-10 w-auto object-contain"
                />
                </Link>
                <h1 className="mt-5 text-2xl font-semibold tracking-tight text-gray-900">Create account</h1>
                <p className="mt-1 text-sm text-gray-600">Fill in your details to get started.</p>
              </div>

              <form className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      placeholder="First Name"
                      required
                      className="mt-2 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      placeholder="Last Name"
                      required
                      className="mt-2 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    placeholder="Username"
                    required
                    className="mt-2 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Email"
                    required
                    className="mt-2 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    required
                    className="mt-2 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10"
                  />
                </div>

                <button type="submit" className="w-full rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-black">
                  Create Account
                </button>

                <p className="pt-2 text-center text-sm text-gray-600">
                  Already have an account?{" "}
                  <Link href="/account/login" className="font-medium text-gray-900 hover:underline">
                    Login
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default RegisterPage;
