import log from 'cl.jotacalderon.cf.framework/lib/log.js';
const logger = log(import.meta.filename);
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';
import service from './service.js';

import domain from '../domain.js';

export default {
  correos: async function (req, res) {
    try {
      const respuesta = await service.correos(domain.getParentDomain(req.headers.host));

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.APIError(req, res, constants.error.rest.correos + ' ' + constants.error.controlador);
    }
  },
  subscritos: async function (req, res) {
    try {
      const respuesta = await service.subscritos({
        domain: domain.getParentDomain(req.headers.host),
        cookie: req.headers.cookie,
      });
      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.APIError(
        req,
        res,
        constants.error.rest.subscritos + ' ' + constants.error.controlador
      );
    }
  },
};
