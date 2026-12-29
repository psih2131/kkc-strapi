'use strict';

function readClientIp(ctx) {
	const forwarded = ctx.request.headers['x-forwarded-for'];
	if (typeof forwarded === 'string' && forwarded.trim()) {
		return forwarded.split(',')[0].trim();
	}

	return ctx.request.ip || '';
}

module.exports = {
	beforeCreate(event) {
		const ctx = strapi.requestContext.get();
		if (!ctx) return;

		event.params.data.ip = readClientIp(ctx);

		const userAgent = ctx.request.headers['user-agent'];
		if (typeof userAgent === 'string' && userAgent) {
			event.params.data.user_agent = userAgent;
		}
	},
};
