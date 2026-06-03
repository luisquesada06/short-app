"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [mensaje, setMensaje] =
    useState("");

  const handleSubmit =
    async (
      e: React.FormEvent
    ) => {

      e.preventDefault();

      try {

        const res =
          await fetch(
            "/api/login",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                email,
                password,
              }),
            }
          );

        const data =
          await res.json();

        setMensaje(
          data.message
        );

        if (res.ok) {

          router.push(
            "/dashboard"
          );
        }

      } catch (error) {

        console.log(error);

        setMensaje(
          "Error iniciando sesión"
        );
      }
    };

  return (

    <div className="min-h-screen bg-black flex items-center justify-center p-4">

      <div className="bg-zinc-900 p-8 rounded-2xl w-full max-w-md shadow-2xl border border-zinc-800">

        <h1 className="text-3xl font-bold text-white mb-6 text-center">

          Iniciar Sesión

        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            required
            className="w-full p-3 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            required
            className="w-full p-3 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-lg text-white font-bold"
          >

            Iniciar Sesión

          </button>

        </form>

        {
          mensaje && (

            <p className="text-center text-white mt-4">

              {mensaje}

            </p>
          )
        }

        <p className="text-center text-zinc-400 mt-6">

          ¿No tienes cuenta?

          {" "}

          <Link
            href="/register"
            className="text-blue-500 hover:text-blue-400"
          >
            Regístrate
          </Link>

        </p>

      </div>

    </div>
  );
}

