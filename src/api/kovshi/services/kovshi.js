'use strict';

/**
 * kovshi service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::kovshi.kovshi');
