import controlador from './lib/08.config.smtp/controller.js';

export default {
  /**
   * @swagger
   * /api/config/smtp:
   *   get:
   *     tags:
   *       - ApiAdministracion
   *     summary: api para obtener configuracion SMTP
   *     description: api para obtener configuracion SMTP
   *     x-roles: ['root']
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/config/smtp')
  //@method(['get'])
  //@roles(['root'])
  read: controlador.read,

  /**
   * @swagger
   * /api/config/smtp:
   *   put:
   *     tags:
   *       - ApiAdministracion
   *     summary: api para actualizar configuracion SMTP
   *     description: api para actualizar configuracion SMTP
   *     x-roles: ['root']
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/config/smtp')
  //@method(['put'])
  //@roles(['root'])
  update: controlador.update,
};
