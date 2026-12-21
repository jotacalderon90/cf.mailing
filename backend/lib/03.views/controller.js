import log from 'cl.jotacalderon.cf.framework/lib/log.js';
const logger = log(import.meta.filename);
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import domain from '../domain.js';
import view from '../view.js';

import constants from './constants.js';

export default {
  renderIndex: async function (req, res) {
    try {
      res.render(await view('mailing/01.index/_', req.headers.host), {
        roles: req.user ? req.user.roles : [],
        __hostAccount: domain.getHostAccount(req),
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req)
      });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.renderIndex + ' ' + constants.error.controlador
      );
    }
  },
  renderForm: async function (req, res) {
    try {
      res.render(await view('mailing/02.form/_', req.headers.host), {
        roles: req.user ? req.user.roles : [],
        __hostAccount: domain.getHostAccount(req),
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req)
      });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.renderForm + ' ' + constants.error.controlador
      );
    }
  },
  renderConfig: async function (req, res) {
    try {
      res.render(await view('mailing/03.config/_', req.headers.host), {
        roles: req.user ? req.user.roles : [],
        __hostAccount: domain.getHostAccount(req),
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req)
      });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.renderConfig + ' ' + constants.error.controlador
      );
    }
  },
};
