import { useEffect, useState } from "react";
import { useRouter } from "next/router";
// import { db } from "../lib/db";

interface UserProfile {
  id: number;
  email: string;
  name: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("jwt_token");
    if (!token) {
      router.push("/login");
      return;
    }

    fetch("https://api.escuelajs.co/api/v1/auth/profile", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch(() => router.push("/login"));
  }, [router]);

  if (!profile) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Profile</h1>
        <p>
          <strong>ID:</strong> {profile.id}
        </p>
        <p>
          <strong>Name:</strong> {profile.name}
        </p>
        <p>
          <strong>Email:</strong> {profile.email}
        </p>
        <button
          className="mt-6 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition"
          onClick={() => {
            localStorage.removeItem("jwt_token");
            router.push("/");
          }}
        >
          Logout
        </button>
        <button
          className="mt-6 bg-lime-600 text-white py-2 px-4 ml-4 rounded hover:bg-lime-700 transition"
          onClick={() => {
            localStorage.removeItem("jwt_token");
            router.push("/product");
          }}
        >
          Product
        </button>
      </div>
    </div>
  );
}
