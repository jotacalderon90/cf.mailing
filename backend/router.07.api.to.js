import controlador from './lib/07.api.to/controller.js';

export default {
  /**
   * @swagger
   * /api/to/correos:
   *   get:
   *     tags:
   *       - ApiBase
   *     summary: api para obtener lista de correos únicos
   *     description: api para obtener lista de correos únicos
   *     x-roles: ['root','admin','mailing']
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *       401:
   *         description: No autenticado
   */
  //@route('/api/to/correos')
  //@method(['get'])
  //@roles(['root','admin','mailing'])
  correos: controlador.correos,

  /**
   * @swagger
   * /api/to/subscritos:
   *   get:
   *     tags:
   *       - ApiBase
   *     summary: api para obtener lista de correos subscritos
   *     description: api para obtener lista de correos subscritos
   *     x-roles: ['root','admin','mailing']
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *       401:
   *         description: No autenticado
   */
  //@route('/api/to/subscritos')
  //@method(['get'])
  //@roles(['root','admin','mailing'])
  subscritos: controlador.subscritos,
};
