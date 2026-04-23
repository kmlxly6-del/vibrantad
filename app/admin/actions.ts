'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { attemptCmsLogin, clearCmsSession, establishCmsSession, requireCmsUser } from '@/lib/cms/auth'
import { deleteBlogPost, getBlogPostById, listBlogPosts, saveBlogPost } from '@/lib/cms/blog-storage'
import { buildPostFromFormData } from '@/lib/cms/post-utils'

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  return 'Something went wrong. Please try again.'
}

export async function loginCmsAction(formData: FormData) {
  const email = String(formData.get('email') || '').trim()
  const password = String(formData.get('password') || '').trim()
  const user = await attemptCmsLogin(email, password)

  if (!user) {
    redirect('/admin/login?error=invalid')
  }

  await establishCmsSession(user)
  redirect('/admin')
}

export async function logoutCmsAction() {
  await clearCmsSession()
  redirect('/admin/login')
}

export async function saveCmsPostAction(formData: FormData) {
  await requireCmsUser()

  const id = String(formData.get('id') || '').trim()
  const existing = id ? await getBlogPostById(id) : null
  const failurePath = existing ? `/admin/posts/${existing.id}` : '/admin/posts/new'
  let redirectPath = failurePath

  try {
    const nextPost = buildPostFromFormData(formData, existing)
    const allPosts = await listBlogPosts({ includeDrafts: true })
    const duplicateSlug = allPosts.find((post) => post.slug === nextPost.slug && post.id !== nextPost.id)

    if (duplicateSlug) {
      throw new Error('That slug is already used by another article.')
    }

    await saveBlogPost(nextPost)

    revalidatePath('/admin')
    revalidatePath('/blog')
    revalidatePath(`/blog/${nextPost.slug}`)
    redirectPath = `/admin/posts/${nextPost.id}?saved=1`
  } catch (error) {
    redirectPath = `${failurePath}?error=${encodeURIComponent(getErrorMessage(error))}`
  }

  redirect(redirectPath)
}

export async function deleteCmsPostAction(formData: FormData) {
  await requireCmsUser('admin')

  const id = String(formData.get('id') || '').trim()

  if (!id) {
    redirect('/admin?error=missing-post')
  }

  const deletedPost = await deleteBlogPost(id)

  if (deletedPost) {
    revalidatePath('/admin')
    revalidatePath('/blog')
    revalidatePath(`/blog/${deletedPost.slug}`)
  }

  redirect('/admin?deleted=1')
}
