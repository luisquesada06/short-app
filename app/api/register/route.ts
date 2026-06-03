import { NextResponse } from "next/server";

import bcrypt from "bcryptjs";

import { db } from "@/db/index";

import { users } from "@/db/schema";

export async function POST(req: Request) {
  try {

    const body = await req.json();

    const {
      nombre,
      email,
      password,
      profesion,
      fechaNacimiento,
    } = body;

    const hashedPassword =
      await bcrypt.hash(password, 10);

    await db.insert(users).values({
      nombre,
      email,
      password: hashedPassword,
      profesion,
      fechaNacimiento: new Date(fechaNacimiento),
    });

    return NextResponse.json({
      message: "Usuario registrado correctamente",
    });

  } catch (error: any) {

    console.log(error);

    if (
      error?.cause?.code === "23505"
    ) {
      return NextResponse.json(
        {
          message:
            "El correo ya está registrado",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        message:
          "Error al registrar usuario",
      },
      { status: 500 }
    );
  }
}