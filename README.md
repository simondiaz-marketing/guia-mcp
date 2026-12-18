# Conectá tus apps con IA: guía práctica de MCP

¿Llegaste desde el video? Este recurso lo acompaña con explicaciones paso a paso, ejemplos y prompts listos para copiar y usar en tu aplicación de IA.

## El video

Mira **[Como conectar tus aplicaciones a la Inteligencia Artificial](https://www.youtube.com/watch?v=-3BfrqUSjEQ)** en el [canal de Simón Díaz](https://www.youtube.com/@simondiaz.marketingdigital). En él se muestra cómo conectar aplicaciones como YouMind, Canva y Gemini —y otras herramientas— para trabajar con información, diseños y datos externos sin copiar y pegar entre pestañas.

Los capítulos del video son:

- **00:00 · Cómo conectar tus aplicaciones a la IA**
- **00:23 · Qué es MCP y para qué sirve**
- **01:03 · Ejemplo con Brandfetch y logos oficiales**
- **01:52 · Cómo encontrar conectores en YouMind**
- **02:25 · Ejemplos: Miro, mapas e investigación**
- **03:22 · Composio y conexiones personalizadas**
- **04:23 · Aplicaciones conectadas y ejemplo con Canva**
- **05:38 · Cómo conectar Canva con Gemini**
- **07:25 · Datos del INDEC y MCP de la comunidad**
- **08:39 · Servidores MCP en Visual Studio Code y otras plataformas**

## Usa la guía a tu ritmo

El material está pensado para principiantes. El menú superior agrupa el contenido en **Entender**, **Practicar** y **Referencia** para que vayas directo a la sección que necesites:

- **Entender**: qué es MCP, cómo funciona una conexión (host, cliente MCP, servidor MCP y servicio) y la diferencia entre lectura y escritura.
- Mira el video que acompaña la guía, embebido en el Inicio.
- **Practicar**: conectores en YouMind con Brandfetch, conexiones personalizadas con Composio, Canva en Gemini, datos del INDEC, la biblioteca MCP de VS Code y los tipos de conexión (remoto o local).
- **Referencia**: seguridad y permisos antes de conectar, preguntas frecuentes, lista de comprobación, prompts de ejemplo y recursos oficiales.

## Ten en cuenta

Esta guía usa ejemplos de plataformas de IA que pueden incorporar herramientas mediante MCP, pero **vos decidís qué conexión se habilita y qué acceso se comparte**. No pegues contraseñas, tokens ni códigos de verificación en un chat: ingresalos solo en el mecanismo oficial de cada plataforma.

Los nombres de los menús, las conexiones disponibles, los permisos y los costos pueden cambiar según la plataforma y el plan. Revisá qué acceso autorizás y consultá siempre la documentación oficial.

## Prompt extra: antes de autorizar

En la sección **Prompts** de la guía tenés prompts listos para copiar. Uno de ellos le dice a tu asistente:

> *"Antes de autorizar esta conexión, explicame qué herramientas expone, qué datos comparte, qué acciones puede ejecutar sin mi confirmación y cómo la desconecto. No ejecutes acciones todavía."*

## Estructura del proyecto

La portada queda en la raíz, cada sección vive en su propia carpeta con un `index.html` (URLs limpias, sin `.html` visibles) y los recursos estáticos se agrupan en `assets/`:

```text
guia-mcp/
├── index.html                 # Inicio, video y recorrido
├── que-es/index.html          # 01
├── como-funciona/index.html   # 02
├── youmind/index.html         # 03
├── composio/index.html        # 04
├── canva-gemini/index.html    # 05
├── datos-indec/index.html     # 06
├── vscode/index.html          # 07
├── conexiones/index.html      # 08
├── seguridad/index.html       # 09
├── faq/index.html             # 10
├── checklist/index.html       # 11
├── prompts/index.html         # 12
├── recursos/index.html        # 13
├── README.md
└── assets/
    ├── css/
    │   └── styles.css
    ├── img/
    │   └── favicon.webp
    └── js/
        └── script.js
```

Cada sección es una página independiente con el mismo menú fijo en la parte superior, sus grupos desplegables y botones de anterior/siguiente. Las rutas son relativas para funcionar tanto en la raíz del dominio como en un subdirectorio (por ejemplo, GitHub Pages). Para publicar el sitio estático, configura la carpeta raíz del proyecto como directorio de publicación (Netlify, Vercel, GitHub Pages).

## Enlaces útiles

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [YouMind](https://youmind.com/)
- [Gemini · Apps personalizadas](https://support.google.com/gemini/answer/17209137)
- [Visual Studio Code · Servidores MCP](https://code.visualstudio.com/docs/copilot/customization/mcp-servers)
- [Apps en ChatGPT](https://help.openai.com/en/articles/11487775-connectors-in-chatgpt)
- [Video: Como conectar tus aplicaciones a la Inteligencia Artificial](https://www.youtube.com/watch?v=-3BfrqUSjEQ)
- [Portfolio de Simón Díaz](https://simondiaz-marketing.vercel.app/)
- [Canal de YouTube de Simón Díaz](https://www.youtube.com/@simondiaz.marketingdigital)
