import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FullSlug, resolveRelative } from "../util/path"
import { QuartzPluginData } from "../plugins/vfile"
import { byDateAndAlphabetical } from "./PageList"
import { Date, getDate } from "./Date"
import style from "./styles/blogFeed.scss"
import { classNames } from "../util/lang"

interface Options {
  title?: string
  limit: number
  filter: (f: QuartzPluginData) => boolean
  maxTags: number
}

// وبلاگ‌وار: کارت‌های تازه‌ترین نوشته‌ها با بخش، تاریخ، عنوان، خلاصه و تگ.
export default ((userOpts?: Partial<Options>) => {
  const opts: Options = { limit: 12, filter: () => true, maxTags: 3, ...userOpts }
  const BlogFeed: QuartzComponent = ({ allFiles, fileData, displayClass, cfg }: QuartzComponentProps) => {
    const pages = allFiles.filter(opts.filter).sort(byDateAndAlphabetical(cfg)).slice(0, opts.limit)
    return (
      <section class={classNames(displayClass, "blog-feed")}>
        <h2>{opts.title ?? "تازه‌ترین نوشته‌ها"}</h2>
        <div class="blog-cards">
          {pages.map((page) => {
            const slug = page.slug!
            const section = slug.split("/")[0]
            const title = page.frontmatter?.title ?? slug
            const desc = (page.frontmatter?.description as string | undefined) ?? page.description ?? ""
            const tags = (page.frontmatter?.tags ?? []).slice(0, opts.maxTags)
            const href = resolveRelative(fileData.slug!, slug)
            return (
              <article class="blog-card">
                <div class="blog-card-top">
                  <a class="blog-card-section internal" href={resolveRelative(fileData.slug!, `${section}/index` as FullSlug)}>
                    {section}
                  </a>
                  {page.dates && (
                    <span class="blog-card-date">
                      <Date date={getDate(cfg, page)!} locale={cfg.locale} />
                    </span>
                  )}
                </div>
                <h3>
                  <a href={href} class="internal">
                    {title}
                  </a>
                </h3>
                {desc && <p class="blog-card-desc">{desc}</p>}
                {tags.length > 0 && (
                  <ul class="blog-card-tags">
                    {tags.map((tag: string) => (
                      <li>
                        <a class="internal tag-link" href={resolveRelative(fileData.slug!, `tags/${tag}` as FullSlug)}>
                          {tag}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            )
          })}
        </div>
      </section>
    )
  }
  BlogFeed.css = style
  return BlogFeed
}) satisfies QuartzComponentConstructor
