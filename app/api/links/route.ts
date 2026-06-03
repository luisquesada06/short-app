import { NextResponse } from "next/server";

import { db } from "@/db";

import { links } from "@/db/schema";
import { cookies } from "next/headers";

import { verifyToken } from "@/lib/auth";
function generateSlug(length = 6) {

  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  let slug = "";

  for (let i = 0; i < length; i++) {

    slug += chars.charAt(
      Math.floor(
        Math.random() * chars.length
      )
    );
  }

  return slug;
}

export async function POST(
  req: Request
) {
  try {

    const body = await req.json();

    const {
      originalUrl,
    } = body;

    if (!originalUrl) {

      return NextResponse.json(
        {
          message:
            "URL requerida",
        },
        { status: 400 }
      );
    }

    const cookieStore =
      await cookies();

    const token =
      cookieStore.get(
        "token"
      )?.value;

    if (!token) {

      return NextResponse.json(
        {
          message:
            "No autorizado",
        },
        { status: 401 }
      );
    }

    const payload =
      await verifyToken(
        token
      );

    const userId =
      payload.id as string;

    const slug =
      generateSlug();


    const shortUrl =
      `http://localhost:3000/${slug}`;

    const newLink =
      await db
        .insert(links)
        .values({

          userId,
          originalUrl,

          shortUrl,

          slug,
        })
        .returning();

    return NextResponse.json({

      message:
        "Link creado",

      link:
        newLink[0],
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        message:
          "Error creando link",
      },
      { status: 500 }
    );
  }
}