
const guideSteps = [
    {
        target: "#a-title",
        title: "Gestor de correos electrónicos",
        description: "Bienvenido al sistema de gestión de correos electrónicos del dominio. Desde este módulo puedes administrar la configuración SMTP, consultar los correos generados por los distintos sistemas y gestionar nuevos envíos. También puedes enviar correos individuales, utilizar plantillas o asociar envíos a campañas, según las funcionalidades y permisos disponibles."
    },
    {
        target: "#a-home",
        title: "Menú principal",
        description: "Utiliza esta opción para regresar al menú principal del sistema y acceder a los módulos y herramientas disponibles."
    },
    {
        target: "#a-config",
        title: "Configuración del servidor SMTP",
        description: "Permite consultar y, si cuentas con los permisos administrativos correspondientes, modificar los parámetros SMTP utilizados por el dominio para el envío de correos electrónicos. Estos ajustes afectan la comunicación con el servidor de correo, por lo que deben ser gestionados exclusivamente por personal autorizado."
    },
    {
        target: "#h4-title",
        title: "Título y actualización de información",
        description: "Identifica el módulo en el que te encuentras. Puedes hacer doble clic sobre el título para actualizar los datos y cargar nuevamente la información disponible."
    },
    {
      target: "#a-new",
      title: "Crear y enviar nuevo correo",
      description: "Utiliza esta opción para redactar y gestionar un nuevo correo electrónico. Podrás definir los destinatarios, asunto y contenido del mensaje, además de utilizar una plantilla o asociar el envío a una campaña, según las opciones disponibles."
    },
    {
        target: "#dv-filter",
        title: "Búsqueda y filtrado de correos",
        description: "Utiliza este filtro para localizar correos dentro de los registros cargados. Puedes realizar búsquedas por dirección de correo electrónico, asunto, origen o identificador de campaña, facilitando el seguimiento de los envíos."
    },
    {
        target: "#tbl-data",
        title: "Registro de correos electrónicos",
        description: "En esta tabla se muestran los correos electrónicos gestionados por los sistemas del dominio. Podrás consultar información relevante de cada envío, como destinatario, asunto, origen, cantidad de intentos, estado y seguimiento de visualización."
    },
    {
        target: "#td-tries",
        title: "Cantidad de intentos de envío",
        description: "Indica cuántos intentos se han realizado para enviar el correo electrónico. Un número elevado de intentos, especialmente superior a tres, puede indicar problemas de entrega o comunicación con el servidor SMTP y debería ser revisado por administración."
    },
    {
        target: "#td-status",
        title: "Estado del envío",
        description: "Permite identificar el estado actual del correo electrónico y determinar si el proceso de envío se completó correctamente o si presenta algún inconveniente. Considera que un envío aceptado por el servidor SMTP no garantiza necesariamente que el destinatario lo haya recibido en su bandeja de entrada."
    },
    {
        target: "#td-campaign",
        title: "Campaña asociada",
        description: "Muestra el identificador de la campaña a la que pertenece el correo, cuando corresponde. Esta referencia permite relacionar el envío con una campaña y facilitar su seguimiento."
    },
    {
        target: "#td-seen",
        title: "Seguimiento de visualizaciones",
        description: "Indica la cantidad de visualizaciones registradas para el correo electrónico. Al seleccionar este indicador podrás consultar información adicional sobre los eventos de visualización disponibles. Ten presente que este seguimiento depende de mecanismos de apertura y puede no registrar todas las visualizaciones."
    },
    {
        target: "#td-eye",
        title: "Visualizar correo enviado",
        description: "Permite abrir y consultar el contenido del correo electrónico tal como fue generado para su envío. Importante: si el sistema utiliza seguimiento de aperturas, visualizarlo desde esta opción puede incrementar el contador de visualizaciones y alterar las métricas de seguimiento."
    },
    {
        target: "#td-database",
        title: "Consultar registro en base de datos",
        description: "Permite acceder a la representación del correo electrónico almacenada en la base de datos, incluyendo su estructura y los atributos asociados. Esta vista está orientada a tareas de diagnóstico, revisión técnica y auditoría."
    },
    {
        target: "#btn-guide",
        title: "Ayuda y recorrido guiado",
        description: "Puedes volver a iniciar este recorrido cuando lo necesites. Utiliza esta opción para consultar nuevamente las funcionalidades del módulo y recordar las consideraciones técnicas y de seguridad relacionadas con la gestión de correos electrónicos del dominio."
    }
];
