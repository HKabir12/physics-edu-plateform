import SignupForm from "@/app/(auth)/signin/signup-form-demo";
import React from "react";
import SigninLottieFile from "./components/SigninLottieFile";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "সাইন আপ পেজ । মাসুদ’স ফিজিক্স কেয়ার",
  description: "সাইন আপ পেজ । মাসুদ’স ফিজিক্স কেয়ার",
};
const SignUp = () => {
  return (
    <>
      <Navbar></Navbar>
      <div className=" flex flex-col-reverse md:flex-row items-center justify-center">
        <SignupForm />
        <SigninLottieFile />
      </div>
      <Footer></Footer>
    </>
  );
};

export default SignUp;
