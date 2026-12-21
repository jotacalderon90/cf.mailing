import crypto from 'crypto';

import log from 'cl.jotacalderon.cf.framework/lib/log.js';
const logger = log(import.meta.filename);
import request from 'cl.jotacalderon.cf.framework/lib/request.js';
import redis from 'cl.jotacalderon.cf.framework/lib/redis.js';

const apiBase = '/api/integration';

const pathConfig = '/archivosprivados/configuraciones/';

const getBaseURL = function(domain) {
  if (process.env.NODE_ENV === 'production' && process.env.FRONT_MULTIDOMAIN === '1') {
    return 'https://archivosprivados.' + domain;
  } else {
    return process.env.HOST_ARCHIVOSPRIVADOS;
  }
}

const getOptions = function(domain) {
  return {
    headers: {
      'user-agent': 'cf.account',
      'origin': 'account.' + domain
    }
  }
}

export default {
  
  getConfig: async function (domain, pathFile) {
    try {
      const cacheKey = crypto.createHash('md5').update('oauth2' + domain + pathFile).digest('hex');

      if (redis.client) {
        const cached = await redis.get(cacheKey);
        if (cached) return cached;
      }
      
      const pathEncoded = Buffer.from(pathConfig + pathFile, 'utf8').toString('base64');

      const serviceContent = await request.get(getBaseURL(domain) + `${apiBase}/get/${pathEncoded}`, getOptions(domain));
      
      if(serviceContent.data.statusCode === 200) {
        
        if (redis.client) {
          redis.set(cacheKey, serviceContent.data.body, ((60*60)*24));//ttl=1seg - 24h
        }

        return serviceContent.data.body;
      }
      
      return null;      
    } catch (error) {
      logger.error(error);
    }
    
    return null;
  }

}