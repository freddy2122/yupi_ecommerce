"use client";

import { NextPage } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import Link from "next/link";

const Login: NextPage = () => {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginAuth = async (username: string, password: string) => {

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000/api/v1";
      const url = `${baseUrl.replace(/\/$/, "")}/auth/loginWithYupi`;
      const response = await axios.post(url, { username, password });
      // console.log(response.data.user)
      const userData = response.data?.user ?? {};
      const token = userData.token;
      const Username = userData.Username ?? userData.username ?? userData.Email ?? userData.email ?? userData.Name ?? userData.name;
      const Name = userData.Name ?? userData.name ?? Username;
      const TW = userData.TW;
      // Save token to localStorage
      // localStorage.setItem("token", token);
      // localStorage.setItem("username", Username);
      // localStorage.setItem("username", Name);
      console.log('TW', TW)
      localStorage.setItem("token", token);
      localStorage.setItem("username", Username);
      localStorage.setItem("name", Name);
      if (typeof TW === "string") localStorage.setItem('TW', TW);
      if (typeof userData.Currency === "string") localStorage.setItem('Currency', userData.Currency)
      // Create personal info object
      const personalInfo = {
        Name: userData.Name,
        PhoneNo: userData.PhoneNo,
        Email: userData.Email,
        Gender: userData.Gender,
        DOB: userData.DOB,
      };
      localStorage.setItem("personalInfo", JSON.stringify(personalInfo));

      // Create address info object
      const addressInfo = {
        Address1: userData.Address1,
        Address2: userData.Address2,
        PostalCode: userData.PostalCode,
        Country: userData.Country,
        State: userData.State,
        City: userData.City,
      };
      localStorage.setItem("addressInfo", JSON.stringify(addressInfo));
      toast.success("Login successful!");

      // Redirect to the checkout page
      setTimeout(() => router.push(`/`), 200);
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        toast.error("Invalid credentials");
      } else {
        toast.error("An error occurred while logging in");
      }
    }
  };

  return (
    <>
      {/* <Breadcrumb title="login" parent="home" /> */}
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
                <h2 className="text-2xl font-semibold tracking-tight text-white">Welcome back</h2>
                <p className="mt-2 text-sm text-white/80">Sign in to continue your shopping experience.</p>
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
                <h1 className="mt-5 text-2xl font-semibold tracking-tight text-gray-900">Login</h1>
                <p className="mt-1 text-sm text-gray-600">Enter your credentials to access your account.</p>
              </div>

              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  loginAuth(username, password);
                }}
              >
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username"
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="mt-2 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-black"
                >
                  Login
                </button>

                <div className="flex items-center justify-end">
                  <Link
                    className="text-sm font-medium text-gray-600 hover:text-gray-900"
                    href="/account/forget-password"
                    id="fgpwd"
                  >
                    Forgot your password?
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;
