'use strict';

/**
 * production-page service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::production-page.production-page');
