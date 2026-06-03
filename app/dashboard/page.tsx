"use client";

import {
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [url, setUrl] =
    useState("");

  const [mensaje, setMensaje] =
    useState("");

  const [shortUrl, setShortUrl] =
    useState("");

  const [links, setLinks] =
    useState<any[]>([]);
  const totalLinks =
    links.length;

  const totalClicks =
    links.reduce(
      (acc, link) =>
        acc + link.clicks,
      0
    );

  const activeLinks =
    links.filter(
      (link) => link.estado
    ).length;

  const disabledLinks =
    links.filter(
      (link) => !link.estado
    ).length;
  const cargarLinks =
    async () => {

      try {

        const response =
          await fetch(
            "/api/links/user"
          );

        const data =
          await response.json();

        setLinks(data.links);

      } catch (error) {

        console.log(error);
      }
    };


  useEffect(() => {

    cargarLinks();

    const interval =
      setInterval(() => {

        cargarLinks();

      }, 3000);

    return () =>
      clearInterval(interval);

  }, []);



  const handleGenerate =
    async () => {

      const res = await fetch(
        "/api/links",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            originalUrl: url,
          }),
        }
      );

      const data =
        await res.json();

      setMensaje(data.message);

      if (res.ok) {

        setShortUrl(
          data.link.shortUrl
        );

        cargarLinks();

        setUrl("");
      }
    };
  const handleLogout =
    async () => {

      await fetch(
        "/api/logout",
        {
          method: "POST",
        }
      );

      router.push("/login");
    };

  const toggleLink =
    async (
      id: string,
      estado: boolean
    ) => {

      await fetch(
        `/api/links/${id}`,
        {
          method: "PATCH",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            estado:
              !estado,
          }),
        }
      );

      cargarLinks();
    };

  return (

    <div className="min-h-screen bg-black text-white p-8">

      <div className="max-w-5xl mx-auto">

        <div className="flex items-center justify-between mb-8">

          <h1 className="text-4xl font-bold">
            Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
          >
            Cerrar Sesión
          </button>

        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

          <div className="bg-zinc-900 p-6 rounded-2xl shadow-xl">

            <p className="text-zinc-400 text-sm">
              Total Links
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {totalLinks}
            </h2>

          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl shadow-xl">

            <p className="text-zinc-400 text-sm">
              Total Clicks
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {totalClicks}
            </h2>

          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl shadow-xl">

            <p className="text-zinc-400 text-sm">
              Links Activos
            </p>

            <h2 className="text-3xl font-bold mt-2 text-green-400">
              {activeLinks}
            </h2>

          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl shadow-xl">

            <p className="text-zinc-400 text-sm">
              Deshabilitados
            </p>

            <h2 className="text-3xl font-bold mt-2 text-red-400">
              {disabledLinks}
            </h2>

          </div>

        </div>
        <div className="bg-zinc-900 p-6 rounded-2xl shadow-xl">

          <h2 className="text-2xl font-bold mb-4">
            Acortar URL
          </h2>

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="https://ejemplo.com"
              value={url}
              onChange={(e) =>
                setUrl(e.target.value)
              }
              className="flex-1 p-3 rounded-lg bg-zinc-800"
            />

            <button
              onClick={handleGenerate}
              className="bg-blue-600 hover:bg-blue-700 px-6 rounded-lg"
            >
              Generar
            </button>

          </div>

          {
            mensaje && (

              <p className="mt-4">
                {mensaje}
              </p>
            )
          }

          {
            shortUrl && (

              <div className="mt-4 bg-zinc-800 p-4 rounded-lg">

                <p className="mb-2">
                  Link corto:
                </p>

                <a
                  href={shortUrl}
                  target="_blank"
                  className="text-blue-400 underline"
                >
                  {shortUrl}
                </a>

              </div>
            )
          }

        </div>

        <div className="mt-10 bg-zinc-900 p-6 rounded-2xl shadow-xl">

          <h2 className="text-2xl font-bold mb-4">
            Mis Links
          </h2>

          <div className="space-y-4">


            {
              [...links]

                .sort(
                  (a, b) =>
                    Number(b.estado) -
                    Number(a.estado)
                )

                .map((link) => (



                  <div
                    key={link.id}
                    className="bg-zinc-800 p-4 rounded-lg"
                  >

                    <p className="text-sm text-zinc-400">
                      Original:
                    </p>

                    <p className="break-all">
                      {link.originalUrl}
                    </p>

                    <p className="text-sm text-zinc-400 mt-3">
                      Link corto:
                    </p>

                    <a
                      href={link.shortUrl}
                      target="_blank"
                      className="text-blue-400 underline break-all"
                    >
                      {link.shortUrl}
                    </a>

                    <div className="mt-3 flex items-center gap-4 text-sm">

                      <p>
                        Clicks:
                        {" "}
                        {link.clicks}
                      </p>

                      <p>
                        Estado:
                        {" "}
                        {
                          link.estado
                            ? "Activo"
                            : "Deshabilitado"
                        }
                      </p>

                      <button
                        onClick={() => {

                          navigator.clipboard.writeText(
                            link.shortUrl
                          );

                          alert(
                            "Link copiado"
                          );
                        }}
                        className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-lg"
                      >
                        📋 Copiar
                      </button>
                      <button
                        onClick={() =>
                          toggleLink(
                            link.id,
                            link.estado
                          )
                        }
                        className={`px-3 py-1 rounded-lg ${link.estado
                          ? "bg-yellow-600 hover:bg-yellow-700"
                          : "bg-green-600 hover:bg-green-700"
                          }`}
                      >
                        {
                          link.estado
                            ? "Deshabilitar"
                            : "Activar"
                        }
                      </button>
                    </div>

                  </div>
                ))
            }

          </div>

        </div>

      </div>

    </div>
  );
}