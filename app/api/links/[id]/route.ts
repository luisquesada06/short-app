import {
  NextRequest,
  NextResponse
}
  from "next/server";

import { db }
  from "@/db";

import { links }
  from "@/db/schema";

import { eq }
  from "drizzle-orm";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export async function PATCH(
  req: NextRequest,
  props: Props
) {

  try {

    const { id } =
      await props.params;

    const body =
      await req.json();

    const {
      estado,
    } = body;

    const updatedLink =
      await db
        .update(links)
        .set({

          estado,

          fechaDeshabilitacion:
            estado
              ? null
              : new Date(),
        })
        .where(
          eq(
            links.id,
            id
          )
        )
        .returning();

    return NextResponse.json({

      message:
        "Link actualizado",

      link:
        updatedLink[0],
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        message:
          "Error actualizando link",
      },
      { status: 500 }
    );
  }
}