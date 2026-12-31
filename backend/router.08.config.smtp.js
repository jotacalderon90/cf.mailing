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
   *       401:
   *         description: No autenticado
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
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - config
   *             properties:
   *               config:
   *                 type: object
   *                 required:
   *                   - host
   *                   - port
   *                   - user
   *                   - password
   *                 properties:
   *                   host:
   *                     type: string
   *                   secureconnection:
   *                     type: boolean
   *                     default: false
   *                   port:
   *                     type: number
   *                   user:
   *                     type: string
   *                   password:
   *                     type: string
   *                   from:
   *                     type: string
   *                   bcc:
   *                     type: string
   *                   requireTLS:
   *                     type: boolean
   *                     default: false
   *                   _type:
   *                     type: string
   *                     enum: ['smtp', 'oauth2']
   *                     default: smtp
   *                   _file:
   *                     type: string
   *                     description: Requerido cuando _type es oauth2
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
  //@route('/api/config/smtp')
  //@method(['put'])
  //@roles(['root'])
  update: controlador.update,
};
