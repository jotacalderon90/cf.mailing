
const guideSteps = [
    {
        target: "#h4-title",
        title: "Creación de nuevo correo",
        description: "En esta sección podrás configurar y preparar un nuevo correo electrónico para su envío. El proceso contempla definir los destinatarios, establecer el asunto y seleccionar el formato o plantilla que utilizará el mensaje."
    },
    {
        target: "#dv-for",
        title: "Destinatarios del correo",
        description: "Indica las direcciones de correo electrónico que recibirán el mensaje. Si necesitas agregar varios destinatarios, ingresa sus direcciones separadas por comas. También puedes seleccionar destinatarios desde los registros de correos enviados o desde los usuarios suscritos disponibles en el sistema. Antes de continuar, verifica que las direcciones sean correctas."
    },
    {
        target: "#dv-subject",
        title: "Asunto del mensaje",
        description: "Ingresa el asunto que identificará el correo en la bandeja de entrada de los destinatarios. Procura utilizar un texto claro, breve y relacionado con el contenido del mensaje."
    },
    {
        target: "#dv-body",
        title: "Seleccionar el formato del mensaje",
        description: "En esta sección puedes definir cómo se construirá el contenido del correo. Dispones de tres alternativas: texto plano, texto enriquecido o una plantilla predefinida. Para conocer cada modalidad, comenzaremos seleccionando Texto Plano y presionando Siguiente."
    },
    {
        target: "#dv-body",
        title: "Redactar mensaje en texto plano",
        description: "El formato de texto plano permite redactar un mensaje sencillo, sin estilos, imágenes ni elementos de diseño HTML. Solo debes ingresar el texto que deseas comunicar. Una vez revisado, selecciona Texto Enriquecido y presiona Siguiente para conocer la siguiente modalidad."
    },
    {
        target: "#dv-body",
        title: "Redactar mensaje en texto enriquecido",
        description: "Esta modalidad permite crear correos con formato HTML mediante una interfaz de edición visual. Puedes organizar el contenido utilizando títulos, negritas y otros elementos de formato para mejorar la presentación y legibilidad del mensaje. Cuando termines de explorar esta opción, selecciona Plantilla y presiona Siguiente."
    },
    {
        target: "#dv-template",
        title: "Seleccionar una plantilla de correo",
        description: "Al utilizar esta modalidad, debes seleccionar una plantilla desde la lista disponible. Las plantillas contienen una estructura HTML predefinida y pueden administrarse desde el Sistema de Archivos Privados. Para este recorrido, selecciona la plantilla blog.new.post como ejemplo."
    },
    {
        target: "#tbl-metadata",
        title: "Completar los datos de la plantilla",
        description: "Al seleccionar una plantilla, el sistema mostrará los campos editables que esta requiere para generar el mensaje. Por ejemplo, blog.new.post permite completar información como título, imagen, texto y enlace. Algunos valores, como el enlace de desuscripción (unsubscribe), pueden ser generados automáticamente por el sistema para permitir que el destinatario gestione su suscripción."
    },
    {
        target: "#btn-render",
        title: "Previsualizar el correo",
        description: "Una vez completados los campos requeridos de la plantilla, utiliza esta opción para generar una vista previa del correo. Así podrás revisar su contenido, formato y presentación antes de iniciar el proceso de envío."
    },
    {
        target: "#btn-continue",
        title: "Confirmar y programar el envío",
        description: "Cuando hayas revisado la configuración y estés conforme con el resultado, selecciona esta opción para continuar y confirmar el proceso. Los correos se incorporarán a la cola de envío y serán procesados automáticamente en segundo plano. El sistema ejecuta el procesamiento aproximadamente cada minuto, por lo que la entrega puede tardar dependiendo de la cantidad de mensajes pendientes y de la respuesta del servidor SMTP."
    },
    {
        target: "#btn-guide",
        title: "Ayuda y recorrido guiado",
        description: "Puedes volver a iniciar este recorrido cuando lo necesites. Utiliza esta opción para consultar nuevamente las funcionalidades del módulo y recordar las consideraciones técnicas y de seguridad relacionadas con la gestión de correos electrónicos del dominio."
    }
];
