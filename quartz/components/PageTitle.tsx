import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { i18n } from "../i18n"

const PageTitle: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  const title = cfg?.pageTitle ?? i18n(cfg.locale).propertyDefaults.title
  const baseDir = pathToRoot(fileData.slug!)
  return (
    <h1 class={classNames(displayClass, "page-title")}>
      <a href={baseDir}>
        <img class="site-logo" src={`${baseDir}/static/logo.svg`} alt="" width="36" height="36" />
        {title}
      </a>
    </h1>
  )
}

PageTitle.css = `
.page-title {
  margin: 0;
}
.page-title a {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}
.page-title img.site-logo {
  width: 36px;
  height: 36px;
  margin: 0;
  border-radius: 0;
}
`

export default (() => PageTitle) satisfies QuartzComponentConstructor
