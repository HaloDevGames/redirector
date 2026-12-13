export default {
	async fetch(request, env, ctx) {
		if (!currentUser) {
			await init(env)
		}

		const url = new URL(request.url)
		const path = url.pathname
		const method = request.method

		// this code is tailored to my needs, however if you would rather just have a 1 to 1 redirect
		// where only the domain changes, use the last case in the switch statement and remove the
		// first two cases. 

		switch (path) {
		case "/":
			return new Response(302, {
				status: 302,
				headers: { "Location": env.DOMAIN+"/hdg" },
			})
		case "/developers":
			return new Response(302, {
				status: 302,
				headers: { "Location": env.DOMAIN+"/hdg/developers" },
			})
		default:
			return new Response(302, {
				status: 302,
				headers: { "Location": env.DOMAIN+path },
			})
		}
	},
}
