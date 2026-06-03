import { db } from "@/db";

import { links } from "@/db/schema";

import { eq } from "drizzle-orm";

import {
  notFound,
  redirect,
} from "next/navigation";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function RedirectPage(
  props: Props
) {

  const params =
    await props.params;

  const slug =
    params.slug;

  const link =
    await db
      .select()
      .from(links)
      .where(
        eq(
          links.slug,
          slug
        )
      )
      .then(
        (res) => res[0]
      );

  if (!link) {

    notFound();
  }

  await db
    .update(links)
    .set({
      clicks:
        (link.clicks || 0) + 1,
    })
    .where(
      eq(
        links.id,
        link.id
      )
    );

  if (!link.estado) {
    notFound();
  }
  redirect(
    link.originalUrl
  );
}