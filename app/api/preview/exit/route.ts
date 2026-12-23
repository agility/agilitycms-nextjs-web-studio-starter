import { getDynamicPageURL } from '@agility/nextjs/node';
import { draftMode } from 'next/headers'
import { NextRequest, NextResponse } from "next/server";
import { sameOriginPath } from "lib/preview/sameOriginPath";

export async function GET(request: NextRequest, res: NextResponse) {

	const searchParams = request.nextUrl.searchParams

	const slug = searchParams.get('slug')
	const ContentID = searchParams.get('ContentID')

	//disable draft/preview mode
	draftMode().disable()

	let path = slug || "/"

	if (ContentID) {
		const dynamicPath = await getDynamicPageURL({ contentID: Number(ContentID), preview: false, slug: slug || undefined });
		if (dynamicPath) {
			path = dynamicPath;
		}

	}

	// Redirect to the url, always on this site
	const sitePath = sameOriginPath(path)
	const url = sitePath + (sitePath.includes("?") ? "&" : "?") + "preview=0"

	return new Response(`Exiting preview mode`, {
		status: 307,
		headers: {
			"Location": url,
		}

	});

}