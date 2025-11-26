import React, { useState } from "react";
import Spinner from "../components/Spinner";
const Password = () => {
  return (
    <div className="w-full flex items-end flex-col md:w-1/4">
      <div className="w-2/3 py-5  px-1">
        <img src="/logo-ar.svg" />
      </div>
      <div className="full py-5  px-1">
        <img src="/3.png" />
      </div>
      <div className="w-full items-center flex justify-center gap-x-6 py-3">
        <button
          type="submit"
          className="bg-rose-800 text-white py-3 text-lg px-10 rounded-full"
          onClick={()=>window.location.href='/card'}
        >
          دفع
        </button>
        <span>
          <span
            className="border border-gray-500 text-black py-3 text-base px-10 rounded-full"
            onClick={() => window.history.back()}
          >
            السابق
          </span>
        </span>
      </div>
    </div>
  );
};

export default Password;
