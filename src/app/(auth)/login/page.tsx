import React from "react";

import { LoginLottieFile } from "./components/LoginLottieFile";
import LoginForm from "./components/LoginForm";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "লগইন পেজ । মাসুদ’স ফিজিক্স কেয়ার",
  description: "লগইন পেজ । মাসুদ’স ফিজিক্স কেয়ার",
};
const LoginPage = () => {
  return (
    <>
    <Navbar></Navbar>
    <div className="flex flex-col-reverse md:flex-row items-center justify-center py-6 sm:space-y-0 md:space-x-8">
      <LoginForm></LoginForm>
      <LoginLottieFile />
    </div>
    <Footer></Footer>
    </>
  );
};

export default LoginPage;
