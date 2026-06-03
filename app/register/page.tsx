
"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

export default function RegisterPage() {

  const router = useRouter();

  const [formData, setFormData] =
    useState({
      nombre: "",
      email: "",
      password: "",
      confirmPassword: "",
      profesion: "",
      fechaNacimiento: "",
    });

  const [mensaje, setMensaje] =
    useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (
      e: React.FormEvent
    ) => {

      e.preventDefault();

      if (
        formData.password !==
        formData.confirmPassword
      ) {

        setMensaje(
          "Las contraseñas no coinciden"
        );

        return;
      }

      try {

        const res =
          await fetch(
            "/api/register",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify(
                formData
              ),
            }
          );

        const data =
          await res.json();

        setMensaje(
          data.message
        );

        if (res.ok) {

          setTimeout(() => {

            router.push(
              "/login"
            );

          }, 1500);
        }

      } catch (error) {

        console.log(error);

        setMensaje(
          "Error registrando usuario"
        );
      }
    };

  return (

    <div className="min-h-screen bg-black flex items-center justify-center p-4">

      <div className="bg-zinc-900 p-8 rounded-2xl w-full max-w-md shadow-2xl border border-zinc-800">

        <h1 className="text-3xl font-bold text-white mb-2 text-center">

          Crear Cuenta

        </h1>

        <p className="text-zinc-400 text-center mb-6">

          Regístrate para comenzar a acortar URLs

        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none border border-zinc-700 focus:border-blue-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Correo"
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none border border-zinc-700 focus:border-blue-500"
          />

          <input
            type="text"
            name="profesion"
            placeholder="Profesión"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none border border-zinc-700 focus:border-blue-500"
          />

          <input
            type="date"
            name="fechaNacimiento"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none border border-zinc-700 focus:border-blue-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none border border-zinc-700 focus:border-blue-500"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirmar contraseña"
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none border border-zinc-700 focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-lg text-white font-bold"
          >

            Registrarse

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

          ¿Ya tienes cuenta?

          {" "}

          <Link
            href="/login"
            className="text-blue-500 hover:text-blue-400"
          >
            Inicia Sesión
          </Link>

        </p>

      </div>

    </div>
  );
}