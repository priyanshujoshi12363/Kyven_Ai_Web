"use client";
import { generateToken } from "@/lib/firebase";
export default function PreRegisterButton() {
  const handleClick = async () => {
    try {
      const token = await generateToken();

      if (!token) {
        alert("Permission denied or token failed.");
        return;
      }

      await fetch("/api/subscriber", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      });

      alert("Successfully Pre-Registered 🚀");
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  return (
    <button
      onClick={handleClick}
      className="px-6 py-3 bg-black text-white rounded-xl"
    >
      Pre-Register
    </button>
  );
}