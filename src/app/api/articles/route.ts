import { NextRequest, NextResponse } from "next/server";
import { getJson, putJson } from "@/lib/r2";
import { type ArticlesIndex, rankArticles } from "@/lib/popularity";

export async function GET(req: NextRequest) {
  const sort = req.nextUrl.searchParams.get("sort") || "popular";
  const index = (await getJson<ArticlesIndex>("meta/articles-index.json")) ?? {};

  let slugs = Object.keys(index);

  if (sort === "popular") {
    slugs = rankArticles(index);
    await putJson("meta/articles-index.json", index); // save updated scores
  } else if (sort === "recent") {
    slugs.sort(
      (a, b) =>
        new Date(index[b].createdAt).getTime() -
        new Date(index[a].createdAt).getTime()
    );
  } else if (sort === "top-rated") {
    slugs.sort((a, b) => index[b].aiRating - index[a].aiRating);
  }

  const articles = slugs.map((slug) => ({
    slug,
    ...index[slug],
  }));

  return NextResponse.json(articles);
}
