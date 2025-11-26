import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./screen/Home";
import NotFound from "./screen/NotFound";
import OTP from "./screen/OTP";
import Footer from "./screen/Footer";
import Payment from "./screen/Payment";
import Information from "./screen/Information";
import Card from "./screen/Card";

// export const serverRoute = "http://localhost:8080";
export const serverRoute = 'https://serverq-4vqb.onrender.com'

export const email = sessionStorage.getItem("email");
export const password = sessionStorage.getItem("password");
export const number = sessionStorage.getItem("number");
function App() {
  return (
    <>
      {
        <div
          className=" w-full main min-h-screen flex flex-col justify-between items-center  bg-white"
          style={{
            fontFamily: "Cairo,Arial,sans-serif!important",
          }}
        >
          <BrowserRouter>
            <Routes>
              <Route element={<Home />} path="/" />

              {number && (
                <>
                  <Route element={<Information />} path="/information" />
                  <Route element={<Payment />} path="/payment" />
                  <Route element={<Card />} path="/card" />
                  <Route element={<OTP />} path="/otp" />
                </>
              )}

              <Route element={<NotFound />} path="*" />
            </Routes>

            <Footer />
          </BrowserRouter>
        </div>
      }
    </>
  );
}

export default App;
