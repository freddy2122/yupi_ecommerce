import React from "react";
import { NextPage } from "next";
import Link from "next/link";

const ForgetPassword: NextPage = () => {
  return (
    <>
      <section className="min-h-screen bg-gray-50">
        <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10 lg:px-6">
          <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Forget Your Password</h1>
              <p className="mt-2 text-sm text-gray-600">Enter your email and we’ll help you reset your password.</p>
            </div>

            <form className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="mt-2 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <button type="submit" className="w-full rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-black">
                Submit
              </button>

              <div className="text-center">
                <Link href="/account/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                  Back to login
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default ForgetPassword;
