'use client'

import { useState } from 'react'
import { FaCheck, FaShare } from 'react-icons/fa'
import { DownloadMarkdownButton } from './DownloadMarkdownButton'
import { DownloadPdfButton } from './DownloadPdfButton'

interface ArticleActionsProps {
	articleId: string
	description: string
	slug: string
	title: string
	url: string
}

export function ArticleActions({
	articleId,
	description,
	slug,
	title,
	url
}: ArticleActionsProps) {
	const [copied, setCopied] = useState(false)

	async function handleShare() {
		setCopied(false)

		const data = {
			text: description,
			url,
			title: `Blog | ${title}`
		}

		if (typeof navigator.share === 'function') {
			try {
				await navigator.share(data)
				return
			} catch (error) {
				if (
					error instanceof DOMException &&
					error.name === 'AbortError'
				) {
					return
				}
			}
		}

		try {
			await navigator.clipboard.writeText(url)
			setCopied(true)
		} catch {
			window.prompt('Copy article link:', url)
		}
	}

	return (
		<div className='flex w-full flex-row flex-nowrap items-center gap-2 sm:w-auto'>
			<button
				type='button'
				onClick={handleShare}
				className='btn btn-ghost btn-md w-full flex-1 gap-2 rounded-xl font-semibold sm:btn-square sm:btn-lg sm:w-auto sm:flex-none sm:rounded-lg md:p-4'
				aria-label={copied ? 'Link copied' : 'Share article'}
				title={copied ? 'Link copied' : 'Share article'}
			>
				{copied ? (
					<FaCheck aria-hidden='true' className='h-7 w-7' />
				) : (
					<FaShare aria-hidden='true' className='h-7 w-7' />
				)}
			</button>

			<span aria-live='polite' className='sr-only'>
				{copied ? 'Link copied to clipboard' : ''}
			</span>

			<DownloadMarkdownButton slug={slug} />
			<DownloadPdfButton
				articleId={articleId}
				slug={slug}
				title={title}
			/>
		</div>
	)
}
