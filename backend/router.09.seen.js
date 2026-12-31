import controlador from './lib/09.seen/controller.js';

export default {
  /**
   * @swagger
   * /seen/{hash}:
   *   get:
   *     tags:
   *       - ApiSeen
   *     summary: api para marcar correo como visto
   *     description: api para marcar correo como visto
   *     parameters:
   *       - in: path
   *         name: hash
   *         required: true
   *         description: Hash identificador del correo (terminado en .png)
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/seen/:hash')
  //@method(['get'])
  create: controlador.create,

  /**
   * @swagger
   * /api/seen/{hash}/collection:
   *   get:
   *     tags:
   *       - ApiSeen
   *     summary: api para ver info de vistos
   *     description: api para ver info de vistos
   *     x-roles: ['root','admin','mailing']
   *     parameters:
   *       - in: path
   *         name: hash
   *         required: true
   *         description: Hash identificador del correo
   *         schema:
   *           type: string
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
  //@route('/api/seen/:hash/collection')
  //@method(['get'])
  //@roles(['root','admin','mailing'])
  collection: controlador.collection,
};
