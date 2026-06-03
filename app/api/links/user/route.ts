import { NextResponse } from "next/server";

import { db } from "@/db";

import { links } from "@/db/schema";

import { eq } from "drizzle-orm";

import { cookies } from "next/headers";

import { verifyToken } from "@/lib/auth";

export async function GET() {

  try {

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

    const userLinks =
      await db
        .select()
        .from(links)
        .where(
          eq(
            links.userId,
            userId
          )
        );

    return NextResponse.json({
      links: userLinks,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        message:
          "Error obteniendo links",
      },
      { status: 500 }
    );
  }
}