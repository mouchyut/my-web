import { ReactNode } from "react";
import Navbar from "../components/Navbar/page";

export default function SharedLayout({children}:{children:ReactNode}) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
