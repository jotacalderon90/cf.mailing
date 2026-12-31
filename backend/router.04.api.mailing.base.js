import controlador from './lib/04.api.mailing.base/controller.js';

export default {
  /**
   * @swagger
   * /api/mailing/total:
   *   get:
   *     tags:
   *       - ApiBase
   *     summary: api para total de una coleccion
   *     description: api para total de una coleccion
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
  //@route('/api/mailing/total')
  //@method(['get'])
  //@roles(['root','admin','mailing'])
  total: controlador.total,

  /**
   * @swagger
   * /api/mailing/collection:
   *   get:
   *     tags:
   *       - ApiBase
   *     summary: api para listar una coleccion
   *     description: api para listar una coleccion
   *     x-roles: ['root','admin','mailing']
   *     parameters:
   *       - in: query
   *         name: skip
   *         required: true
   *         schema:
   *           type: string
   *         description: desde para obtención de colección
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
  //@route('/api/mailing/collection')
  //@method(['get'])
  //@roles(['root','admin','mailing'])
  collection: controlador.collection,
};
