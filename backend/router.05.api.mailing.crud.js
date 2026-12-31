import controlador from './lib/05.api.mailing.crud/controller.js';

export default {
  /**
   * @swagger
   * /api/mailing/{id}:
   *   get:
   *     tags:
   *       - ApiCrud
   *     summary: api para visualizar un correo
   *     description: api para visualizar un correo
   *     x-roles: ['root', 'admin', 'mailing']
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador del correo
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
  //@route('/api/mailing/:id')
  //@method(['get'])
  //@roles(['root', 'admin', 'mailing'])
  read: controlador.read,

  /**
   * @swagger
   * /api/mailing/{id}:
   *   delete:
   *     tags:
   *       - ApiCrud
   *     summary: api para eliminar un correo
   *     description: api para eliminar un correo
   *     x-roles: ['root']
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador del correo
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
  //@route('/api/mailing/:id')
  //@method(['delete'])
  //@roles(['root'])
  delete: controlador.delete,
};
