import { notFound } from "next/navigation";
import { isLanguageCode } from "@/lib/constant";
import { Blog } from "@/components/blog/Blog";
import { getBlogsByCategory } from "@/lib/utils";
import { Pagination } from "@/components/Pagination";
export const dynamic = "force-static";
export const revalidate = 300;
export default async function Page({
  params,
}: PageProps<"/[locale]/blog">) {
  const { locale } = await params;
  if (!isLanguageCode(locale)) notFound();
  const data = getBlogsByCategory({
    lang: locale,
    category: "all",
    page: 1,
  });
  return (
    <div className="flex flex-col gap-2 ">
      <div className="flex flex-col gap-4">
        {data?.posts?.map((blog) => (
          <Blog
            key={`${blog.language}-${blog.title}`}
            blog={blog}
            locale={locale}
          />
        ))}
        {data?.posts?.length ? (
          <Pagination
            pagination={data?.pagination}
            lang={locale}
            category={"all"}
            currentPage={1}
          />
        ) : (
          <div>no blog</div>
        )}
      </div>
    </div>
  );
}
