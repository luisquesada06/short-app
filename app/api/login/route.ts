import { NextResponse } from "next/server";

import bcrypt from "bcryptjs";

import { db } from "@/db";

import { users } from "@/db/schema";

import { eq } from "drizzle-orm";
import { createToken } from "@/lib/auth";

import { cookies } from "next/headers";
export async function POST(
  req: Request
) {
  try {

    const body = await req.json();

    const { email, password } =
      body;

    const userResult = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    const user = userResult[0];

    if (!user) {

      return NextResponse.json(
        {
          message:
            "Usuario no encontrado",
        },
        { status: 404 }
      );
    }

    const passwordMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!passwordMatch) {

      return NextResponse.json(
        {
          message:
            "Contraseña incorrecta",
        },
        { status: 401 }
      );
    }

    const token =
      await createToken({
        id: user.id,
        email: user.email,
      });

    const cookieStore =
      await cookies();

    cookieStore.set(
      "token",
      token,
      {
        httpOnly: true,

        secure: false,

        path: "/",

        maxAge:
          60 * 60 * 24 * 7,
      }
    );

    return NextResponse.json({
      message:
        "Login exitoso",
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        message:
          "Error al iniciar sesión",
      },
      { status: 500 }
    );
  }
}