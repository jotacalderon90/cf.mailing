import controlador from './lib/03.views/controller.js';

export default {
  /**
   * @swagger
   * /:
   *   get:
   *     tags:
   *       - Vistas
   *     summary: obtener vista principal
   *     description: obtiene vista principal
   *     x-roles: ['root', 'admin','mailing']
   *     responses:
   *       200:
   *         description: Respuesta en HTML
   *         content:
   *           text/html:
   *             schema:
   *               type: string
   *       401:
   *         description: No autenticado
   */
  //@route('/')
  //@method(['get'])
  //@roles(['root', 'admin','mailing'])
  renderIndex: controlador.renderIndex,

  /**
   * @swagger
   * /form:
   *   get:
   *     tags:
   *       - Vistas
   *     summary: formulario para nuevo correo
   *     description: formulario para nuevo correo
   *     x-roles: ['root', 'admin','mailing']
   *     responses:
   *       200:
   *         description: Respuesta en HTML
   *         content:
   *           text/html:
   *             schema:
   *               type: string
   *       401:
   *         description: No autenticado
   */
  //@route('/form')
  //@method(['get'])
  //@roles(['root', 'admin','mailing'])
  renderForm: controlador.renderForm,

  /**
   * @swagger
   * /admin/configuration:
   *   get:
   *     tags:
   *       - Vistas
   *     summary: formulario de configuración
   *     description: formulario de configuración
   *     x-roles: ['root']
   *     responses:
   *       200:
   *         description: Respuesta en HTML
   *         content:
   *           text/html:
   *             schema:
   *               type: string
   *       401:
   *         description: No autenticado
   */
  //@route('/admin/configuration')
  //@method(['get'])
  //@roles(['root'])
  renderConfig: controlador.renderConfig,
};
