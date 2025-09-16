"use client";

import Image from "next/image";

const inputsData = [
  {
    name: "email",
    type: "email",
    placeholder: "Enter you email",
  },

  {
    name: "password",
    type: "password",
    placeholder: "Enter you Password",
  },
];

const Register = () => {
  return (
    <div className="h-svh flex items-center justify-center">
      <form className="rounded-lg flex flex-col items-center justify-center gap-5 shadow-2xl p-7">
        <div className="flex items-center justify-center">
          <div className="relative size-8">
            <Image fill alt="logo" src={"/medical-logo.jpg"} className="" />
          </div>
          <h2 className="font-bold">Login</h2>
        </div>
        {inputsData.map(({ type, name, placeholder }, index) => (
          <input
            className="border border-[#DDD] p-1.5 min-w-[300px]"
            key={index}
            type={type}
            name={name}
            placeholder={placeholder}
          />
        ))}

        <button
          type="submit"
          className="bg-[#0055d9] text-white w-fit text-sm p-2 px-3 rounded-lg"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Register;
