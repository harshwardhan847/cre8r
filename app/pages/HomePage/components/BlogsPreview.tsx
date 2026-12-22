import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import {
  LATEST_POSTS_COUNT,
  formatBlogDate,
  getPostsPage,
  type BlogCard,
} from "~/lib/blog";
import { useFreshData } from "~/lib/use-fresh-data";
import { STATS } from "~/constants";
import { cn } from "~/lib/utils";

const fetchLatestPosts = async (signal: AbortSignal) =>
  (await getPostsPage({ limit: LATEST_POSTS_COUNT }, { signal })).posts;

type BlogsPreviewProps = {
  posts: BlogCard[];
};

const BlogsPreview = ({ posts: prerenderedPosts }: BlogsPreviewProps) => {
  const posts = useFreshData(prerenderedPosts, fetchLatestPosts);
  if (posts.length === 0) return null;

  const [featured, ...rest] = posts;

  return (
    <section className="w-full border-t border-border/10 bg-background py-12 md:py-20">
      <div className="container mx-auto flex max-w-6xl flex-col gap-8 px-4 md:gap-10 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">Playbooks</p>
            <h2 className="h2 text-balance">Lessons from {STATS.CAMPAIGNS} campaigns</h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            All posts
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* One featured post with its title over the cover, the rest as
            compact image-led rows beside it. No excerpts: the title and
            picture carry it. */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
          <Link
            to={`/blog/${featured.slug}`}
            className={cn(
              "group relative isolate flex min-h-80 overflow-hidden rounded-2xl bg-neutral-900 lg:min-h-96",
              rest.length > 0 ? "lg:col-span-3" : "lg:col-span-5",
            )}
          >
            <img
              src={featured.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 -z-10 h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
            <div className="mt-auto flex flex-col gap-2 p-6 text-white md:p-8">
              <span className="text-xs font-medium uppercase tracking-wider text-white/70">
                {formatBlogDate(featured.publishedAt)}
              </span>
              <h3 className="h3 line-clamp-3 text-balance">{featured.title}</h3>
            </div>
          </Link>

          {rest.length > 0 && (
          <div className="flex flex-col gap-4 lg:col-span-2">
            {rest.map((blog) => (
              <Link
                key={blog.id}
                to={`/blog/${blog.slug}`}
                className="group flex flex-1 items-center gap-4 rounded-2xl border border-border/10 bg-white p-3 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:w-28">
                  <img
                    src={blog.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex min-w-0 flex-col gap-1.5 pr-2">
                  <span className="text-xs text-muted-foreground">
                    {formatBlogDate(blog.publishedAt)}
                  </span>
                  <h3 className="line-clamp-3 text-sm font-medium leading-snug group-hover:underline md:text-base">
                    {blog.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogsPreview;
