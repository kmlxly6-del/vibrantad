import type { BlogPostRecord } from '@/lib/cms/types'
import MediaUploader from '@/components/admin/MediaUploader'

type PostEditorFormProps = {
  post: BlogPostRecord
  action: (formData: FormData) => void | Promise<void>
  canDelete?: boolean
  deleteAction?: (formData: FormData) => void | Promise<void>
  saved?: boolean
}

const fieldClassName =
  'mt-2 w-full rounded-2xl border border-[rgba(222,190,239,0.14)] bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[rgba(222,190,239,0.32)] focus:border-[rgba(222,190,239,0.35)] focus:bg-[rgba(255,255,255,0.05)]'

export default function PostEditorForm({ post, action, canDelete = false, deleteAction, saved = false }: PostEditorFormProps) {
  return (
    <div className="grid gap-8 xl:grid-cols-[0.72fr_0.28fr]">
      <form action={action} className="space-y-6">
        <input type="hidden" name="id" defaultValue={post.id} />

        <section className="rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6 md:p-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold text-white">Article Editor</h2>
              <p className="mt-2 text-sm leading-7 text-[rgba(222,190,239,0.66)]">
                Write naturally. Use a new line starting with <code>##</code> for each article section heading.
              </p>
            </div>

            {saved ? (
              <span className="rounded-full border border-[rgba(74,222,128,0.25)] bg-[rgba(74,222,128,0.12)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#86efac]">
                Saved
              </span>
            ) : null}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
              Title
              <input name="title" defaultValue={post.title} className={fieldClassName} placeholder="How Malaysian brands..." />
            </label>
            <label className="block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
              Slug
              <input name="slug" defaultValue={post.slug} className={fieldClassName} placeholder="how-malaysian-brands..." />
            </label>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <label className="block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
              Category
              <input name="category" defaultValue={post.category} className={fieldClassName} placeholder="Web Strategy" />
            </label>
            <label className="block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
              Author
              <input name="author" defaultValue={post.author} className={fieldClassName} placeholder="VibrantAd Team" />
            </label>
          </div>

          <label className="mt-5 block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
            Excerpt
            <textarea
              name="excerpt"
              defaultValue={post.excerpt}
              rows={3}
              className={fieldClassName}
              placeholder="Short article summary for cards and previews"
            />
          </label>

          <label className="mt-5 block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
            Intro
            <textarea
              name="intro"
              defaultValue={post.intro}
              rows={5}
              className={fieldClassName}
              placeholder="Opening paragraph at the top of the article"
            />
          </label>

          <label className="mt-5 block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
            Article Body
            <textarea
              name="body"
              defaultValue={post.body}
              rows={18}
              className={`${fieldClassName} font-mono text-[13px] leading-7`}
              placeholder={'## Start with a clear headline\n\nWrite the paragraph below it.\n\nWrite another paragraph.\n\n## Next section\n\nContinue here.'}
            />
          </label>
        </section>

        <section className="rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6 md:p-8">
          <h2 className="font-display text-3xl font-bold text-white">SEO & Media</h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <label className="block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
              SEO Title
              <input name="seoTitle" defaultValue={post.seoTitle} className={fieldClassName} placeholder="SEO-optimised title" />
            </label>
            <div />
          </div>

          <label className="mt-5 block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
            SEO Description
            <textarea
              name="seoDescription"
              defaultValue={post.seoDescription}
              rows={3}
              className={fieldClassName}
              placeholder="Meta description for search engines"
            />
          </label>

          <div className="mt-5">
            <MediaUploader initialValue={post.image} />
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            name="status"
            value="draft"
            className="inline-flex rounded-full border border-[rgba(222,190,239,0.18)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-[rgba(255,255,255,0.3)] hover:bg-[rgba(255,255,255,0.05)]"
          >
            Save as Draft
          </button>
          <button
            type="submit"
            name="status"
            value="published"
            className="inline-flex rounded-full bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] px-5 py-3 text-sm font-semibold text-[#0d0b20] transition hover:-translate-y-0.5 hover:opacity-90"
          >
            Publish Article
          </button>
        </div>
      </form>

      <aside className="space-y-6">
        <section className="rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">Current Status</p>
          <h3 className="mt-3 font-display text-3xl font-bold text-white">
            {post.status === 'published' ? 'Published' : 'Draft'}
          </h3>
          <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.68)]">
            Read time updates automatically. Published date is locked the first time the article goes live.
          </p>

          <dl className="mt-6 space-y-4 text-sm text-[rgba(250,223,210,0.82)]">
            <div className="rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.02)] p-4">
              <dt className="text-[rgba(222,190,239,0.5)]">Read Time</dt>
              <dd className="mt-1 font-semibold text-white">{post.readTime}</dd>
            </div>
            <div className="rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.02)] p-4">
              <dt className="text-[rgba(222,190,239,0.5)]">Published</dt>
              <dd className="mt-1 font-semibold text-white">{post.publishedAt || 'Not published yet'}</dd>
            </div>
            <div className="rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.02)] p-4">
              <dt className="text-[rgba(222,190,239,0.5)]">Updated</dt>
              <dd className="mt-1 font-semibold text-white">{new Date(post.updatedAt).toLocaleString('en-MY')}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">Writing Notes</p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-[rgba(222,190,239,0.68)]">
            <li>Use the excerpt for blog cards and search snippets.</li>
            <li>Put each main section heading on its own line with <code>##</code>.</li>
            <li>For local development, image URLs can point to files in <code>/public</code>.</li>
            <li>For Cloudflare later, this same field can hold an R2 object URL.</li>
          </ul>
        </section>

        {canDelete && deleteAction ? (
          <section className="rounded-[28px] border border-[rgba(239,68,68,0.16)] bg-[rgba(239,68,68,0.06)] p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[rgba(254,202,202,0.76)]">Danger Zone</p>
            <p className="mt-3 text-sm leading-7 text-[rgba(255,228,230,0.82)]">
              Delete permanently removes this post from the CMS and public blog.
            </p>
            <form action={deleteAction} className="mt-5">
              <input type="hidden" name="id" value={post.id} />
              <button
                type="submit"
                className="inline-flex rounded-full border border-[rgba(254,202,202,0.24)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[rgba(255,255,255,0.06)]"
              >
                Delete Article
              </button>
            </form>
          </section>
        ) : null}
      </aside>
    </div>
  )
}
