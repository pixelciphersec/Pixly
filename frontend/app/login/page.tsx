"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../../services/auth.service";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = await login(form);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      router.push("/feed");
    } catch (error) {
      console.error(error);
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="flex w-96 flex-col gap-4"
      >
        <h1 className="text-3xl font-bold">Login</h1>

        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="rounded border p-3"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="rounded border p-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="rounded bg-blue-600 p-3 text-white"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </main>
  );
}