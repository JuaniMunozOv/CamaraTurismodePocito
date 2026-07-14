#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera documento Word de propuesta: reforma web + novedades + ebook — turismopocito.com"""

from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

VINO = RGBColor(0x6B, 0x1F, 0x2E)
VERDE = RGBColor(0x4E, 0x6B, 0x33)
GRIS = RGBColor(0x44, 0x44, 0x44)
GRIS_CLARO = "F2F2F2"
DORADO = RGBColor(0xB8, 0x86, 0x0B)

doc = Document()
normal = doc.styles["Normal"]
normal.font.name = "Calibri"
normal.font.size = Pt(11)
normal.font.color.rgb = GRIS


def shade_cell(cell, color_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), color_hex)
    tcPr.append(shd)


def set_cell_text(cell, text, bold=False, color=None, size=10, white=False, align=None):
    cell.text = ""
    p = cell.paragraphs[0]
    if align:
        p.alignment = align
    run = p.add_run(text)
    run.bold = bold
    run.font.size = Pt(size)
    if white:
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    elif color:
        run.font.color.rgb = color
    else:
        run.font.color.rgb = GRIS


def add_heading(text, color=VINO, size=15, space_before=14):
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.bold = True
    run.font.size = Pt(size)
    run.font.color.rgb = color
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after = Pt(4)
    return p


def add_sub(text, color=VERDE, size=12):
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.bold = True
    run.font.size = Pt(size)
    run.font.color.rgb = color
    p.paragraph_format.space_before = Pt(8)
    p.paragraph_format.space_after = Pt(2)
    return p


def add_para(text, size=11, italic=False, bold=False):
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.font.size = Pt(size)
    run.italic = italic
    run.bold = bold
    p.paragraph_format.space_after = Pt(6)
    return p


def add_bullet(text, bold_lead=None):
    p = doc.add_paragraph(style="List Bullet")
    if bold_lead:
        r = p.add_run(bold_lead)
        r.bold = True
        r.font.color.rgb = GRIS
    r2 = p.add_run(text)
    r2.font.color.rgb = GRIS
    p.paragraph_format.space_after = Pt(2)
    return p


def divider():
    p = doc.add_paragraph()
    pPr = p._p.get_or_add_pPr()
    pbdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), "6")
    bottom.set(qn("w:space"), "1")
    bottom.set(qn("w:color"), "B8860B")
    pbdr.append(bottom)
    pPr.append(pbdr)


def add_table(headers, data, col_widths=None):
    table = doc.add_table(rows=0, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = "Table Grid"
    hdr = table.add_row().cells
    for i, txt in enumerate(headers):
        set_cell_text(hdr[i], txt, bold=True, white=True, size=10, align=WD_ALIGN_PARAGRAPH.CENTER)
        shade_cell(hdr[i], "6B1F2E")
    for ridx, row in enumerate(data):
        cells = table.add_row().cells
        for i, txt in enumerate(row):
            align = WD_ALIGN_PARAGRAPH.CENTER if i > 0 and len(headers) > 2 else WD_ALIGN_PARAGRAPH.LEFT
            set_cell_text(cells[i], txt, size=9.5, align=align)
            if ridx % 2 == 1:
                shade_cell(cells[i], GRIS_CLARO)
    if col_widths:
        for row in table.rows:
            for i, w in enumerate(col_widths):
                row.cells[i].width = w
    doc.add_paragraph()


# ======================= PORTADA =======================
sp = doc.add_paragraph()
sp.paragraph_format.space_before = Pt(50)

t = doc.add_paragraph()
t.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = t.add_run("Propuesta de Desarrollo")
r.bold = True
r.font.size = Pt(26)
r.font.color.rgb = VINO

t2 = doc.add_paragraph()
t2.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = t2.add_run("Cámara de Turismo de Pocito")
r.bold = True
r.font.size = Pt(20)
r.font.color.rgb = VERDE

t3 = doc.add_paragraph()
t3.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = t3.add_run("turismopocito.com")
r.font.size = Pt(13)
r.font.color.rgb = DORADO

doc.add_paragraph()
sub = doc.add_paragraph()
sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = sub.add_run(
    "Reforma integral del sitio web · Sección de Novedades con publicación por usuario autorizado · "
    "Ebook interactivo de la Cámara"
)
r.italic = True
r.font.size = Pt(12)
r.font.color.rgb = GRIS

doc.add_paragraph()
inv = doc.add_paragraph()
inv.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = inv.add_run("Inversión total del proyecto: $ 500.000")
r.bold = True
r.font.size = Pt(18)
r.font.color.rgb = VINO

r2 = inv.add_run("\n(quinientos mil pesos argentinos)")
r2.font.size = Pt(11)
r2.italic = True
r2.font.color.rgb = GRIS

doc.add_paragraph()
fecha = doc.add_paragraph()
fecha.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = fecha.add_run("Documento de presentación · Julio 2026")
r.font.size = Pt(10)
r.font.color.rgb = GRIS

note = doc.add_paragraph()
note.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = note.add_run("Versión orientada a la toma de decisiones (lenguaje no técnico)")
r.font.size = Pt(9)
r.italic = True
r.font.color.rgb = GRIS

doc.add_page_break()

# ======================= 1. RESUMEN =======================
add_heading("1. Resumen ejecutivo", size=16)
add_para(
    "La Cámara de Turismo de Pocito cuenta hoy con un sitio web funcional que presenta "
    "la institución, los emprendimientos de la zona y un mapa interactivo. Es una base "
    "sólida, pero necesita una actualización para ofrecer una experiencia más rápida, "
    "moderna y fácil de mantener."
)
add_para("Esta propuesta contempla tres entregables integrados:")
add_bullet(
    "rediseño y mejora de rendimiento del sitio actual, con una estructura más clara "
    "e interactiva para el visitante.",
    "Reforma de la página web: ",
)
add_bullet(
    "nuevo bloque en la portada donde se publican novedades semanales, con un sistema "
    "para que un usuario autorizado de la Cámara cargue y publique contenido sin depender "
    "de un programador.",
    "Sección de Novedades: ",
)
add_bullet(
    "guía digital interactiva con la misma información del sitio, pensada para consultar "
    "con menos clics — ideal para compartir en ferias, eventos, folletos o redes.",
    "Ebook interactivo: ",
)
add_para(
    "El valor total del desarrollo es de $ 500.000 (quinientos mil pesos argentinos), "
    "incluyendo los tres componentes, su puesta en marcha y la documentación para el "
    "equipo de la Cámara."
)

divider()

# ======================= 2. ESTADO ACTUAL =======================
add_heading("2. Situación actual del sitio")
add_sub("Lo que funciona bien")
add_bullet("Identidad clara de la Cámara, con logo y secciones definidas.")
add_bullet(
    "Mapa interactivo con emprendimientos por categoría: gastronomía, bodegas, "
    "aceiteras, alojamientos y actividades."
)
add_bullet("Páginas por rubro con fotos, descripción y enlaces a cada lugar.")
add_bullet("Contacto directo por correo e Instagram.")

add_sub("Lo que conviene mejorar")
add_bullet(
    "La página de inicio es muy pesada (alrededor de 3 MB) y tarda en cargar, "
    "especialmente en celulares.",
    "Velocidad: ",
)
add_bullet(
    "La portada es estática y no tiene un espacio para comunicar novedades, "
    "eventos o actualizaciones semanales.",
    "Contenido dinámico: ",
)
add_bullet(
    "La información está repartida en varias páginas; un visitante nuevo puede "
    "no encontrar rápido lo que busca.",
    "Navegación: ",
)
add_bullet(
    "No existe un formato compacto (tipo guía o ebook) para compartir toda la "
    "información de la Cámara en un solo acceso.",
    "Formato alternativo: ",
)

divider()

# ======================= 3. REFORMA WEB =======================
add_heading("3. Reforma integral de la página web")
add_para(
    "No se trata de empezar de cero, sino de modernizar y reorganizar el sitio actual "
    "para que sea más rápido, más atractivo y más fácil de usar, tanto en computadora "
    "como en celular."
)

add_sub("3.1 Rendimiento: que la página cargue rápido")
add_para(
    "Hoy la portada pesa unas tres veces más de lo recomendable porque muchas imágenes "
    "están incrustadas dentro del código en lugar de cargarse como archivos normales. "
    "Eso hace que la página tarde en abrir y que algunos visitantes se vayan antes de verla."
)
add_bullet("Separar y optimizar todas las imágenes del sitio.", "Aligerar la portada: ")
add_bullet("Comprimir fotos al tamaño adecuado para web y celular.", "Optimizar imágenes: ")
add_bullet("Carga progresiva: que lo de abajo se cargue cuando el visitante baja.", "Carga inteligente: ")
add_bullet("Asegurar buena experiencia en celulares (mayoría de visitas de turismo).", "Versión móvil: ")

add_sub("3.2 Nueva estructura y experiencia del visitante")
add_bullet(
    "mensaje de bienvenida claro y botones de acceso rápido a cada rubro "
    "(Bodegas, Aceiteras, Gastronomía, Alojamientos, Actividades).",
    "Portada renovada: ",
)
add_bullet(
    "tarjetas grandes con foto e ícono para cada categoría, con acceso directo.",
    "Accesos visuales: ",
)
add_bullet(
    "buscador y filtros por categoría; cada punto con foto, teléfono, redes y "
    "botón “Cómo llegar”.",
    "Mapa mejorado: ",
)
add_bullet(
    "sección breve “Por qué visitar Pocito” con imágenes y datos de la zona.",
    "Identidad de Pocito: ",
)
add_bullet(
    "títulos y descripciones pensados para que Google muestre mejor el sitio "
    "al buscar turismo en Pocito y San Juan.",
    "Visibilidad en buscadores: ",
)
add_bullet(
    "vista previa atractiva al compartir el enlace por WhatsApp o redes sociales.",
    "Compartir en redes: ",
)

add_sub("3.3 Qué gana la Cámara con la reforma")
add_bullet("Página que abre en pocos segundos y retiene más visitantes.")
add_bullet("Imagen más profesional y actualizada.")
add_bullet("Mejor posicionamiento en búsquedas de turismo local.")
add_bullet("Base sólida para sumar la sección de Novedades y el ebook.")

divider()

# ======================= 4. NOVEDADES =======================
add_heading("4. Sección de Novedades en la página principal")
add_para(
    "Se incorporará un bloque visible en la portada —por ejemplo “Novedades” o "
    "“Esta semana en Pocito”— donde se muestren noticias, eventos, promociones o "
    "avisos de los emprendimientos adheridos. El contenido se actualizará de forma "
    "semanal o según lo requiera la Cámara."
)

add_sub("4.1 ¿Qué verá el visitante?")
add_bullet("Listado de novedades recientes en la portada, con título, fecha y breve resumen.")
add_bullet("Al hacer clic, lectura completa con texto, imágenes y enlaces si corresponde.")
add_bullet("Las novedades más recientes aparecen primero; las antiguas quedan archivadas.")

add_sub("4.2 ¿Cómo publicará la Cámara? (usuario con credenciales)")
add_para(
    "El objetivo es que una persona de la Cámara —sin conocimientos técnicos— pueda "
    "cargar y publicar novedades por su cuenta, con usuario y contraseña propios."
)
add_para("El flujo de trabajo será el siguiente:")
add_bullet("Ingresa a una página privada de administración (no visible para el público).", "1. ")
add_bullet("Escribe el título, el texto de la novedad y, si quiere, sube una o más imágenes.", "2. ")
add_bullet("Puede previsualizar cómo se verá en el sitio antes de publicar.", "3. ")
add_bullet("Al confirmar, la novedad aparece automáticamente en la portada del sitio.", "4. ")
add_bullet("Puede editar o dar de baja una novedad ya publicada cuando lo necesite.", "5. ")

add_sub("4.3 Cómo lo desarrollamos (enfoque técnico resumido)")
add_para(
    "Para que esto funcione sin tener que llamar a un programador cada semana, se "
    "implementará un panel de administración con acceso protegido por usuario y "
    "contraseña. Solo quienes tengan credenciales podrán entrar y publicar."
)
add_para("Opciones evaluadas para el desarrollo:")
add_bullet(
    "panel propio integrado al sitio: el usuario autorizado entra, redacta en un "
    "editor de texto sencillo (similar a escribir un mail o un documento de Word) "
    "y al publicar el contenido queda visible en la web. Es la opción más clara "
    "y controlada para la Cámara.",
    "Recomendada — ",
)
add_bullet(
    "servicio externo de gestión de contenidos: otra alternativa válida si en el "
    "futuro se necesitan más usuarios o más funciones.",
    "Alternativa — ",
)

add_para(
    "En ambos casos, el contenido que envía el usuario autorizado se transforma "
    "automáticamente al formato correcto para mostrarse en la página pública. "
    "No hace falta que quien publica sepa programar ni manejar archivos del servidor."
)

add_sub("4.4 Seguridad y roles")
add_bullet("Acceso restringido: solo usuarios con credenciales válidas pueden publicar.", "Credenciales: ")
add_bullet("Se puede definir un usuario principal (ej. responsable de comunicación de la Cámara).", "Roles: ")
add_bullet("Contraseñas seguras y posibilidad de cambiarlas cuando sea necesario.", "Protección: ")
add_bullet("Las visitas al sitio público no requieren registro ni login.", "Visitantes: ")

add_sub("4.5 Mantenimiento de las novedades")
add_para(
    "Se entregará una guía breve (manual de uso) para que el equipo de la Cámara "
    "sepa cómo crear, editar y publicar novedades. La actualización semanal queda "
    "en manos del usuario autorizado, sin costo adicional por cada publicación."
)

divider()

# ======================= 5. EBOOK =======================
add_heading("5. Ebook interactivo de la Cámara de Turismo")
add_para(
    "Además del sitio web reformado, se desarrollará un ebook o guía digital "
    "interactiva con la misma información de la Cámara: emprendimientos, mapa, "
    "contactos y datos útiles de Pocito. Está pensado para consultarse con "
    "menos clics y en un formato más compacto que navegar varias páginas del sitio."
)

add_sub("5.1 Referencia: experiencia ya desarrollada")
add_para(
    "Este tipo de producto ya fue implementado con éxito en otro proyecto de la "
    "zona: la Guía del Huésped de Finca Don Elías (Pocito). Esa guía es un sitio "
    "interactivo, liviano y fácil de usar en celular, con iconos grandes, secciones "
    "claras y acceso rápido a WiFi, reglas, lugares cercanos y FAQ — todo en pocos toques."
)
add_para(
    "Para la Cámara de Turismo se aplicará el mismo criterio de diseño y usabilidad, "
    "adaptado al contenido institucional y turístico de Pocito."
)

add_sub("5.2 ¿Para qué sirve el ebook?")
add_bullet("Compartir un solo enlace en ferias, eventos, folletos o redes sociales.", "Difusión: ")
add_bullet("Que el visitante encuentre bodegas, alojamientos o gastronomía en 1 o 2 clics.", "Menos clics: ")
add_bullet("Funciona bien en celular, tablet y computadora.", "Multiplataforma: ")
add_bullet("Puede usarse sin conexión estable si se configura como acceso directo en el teléfono.", "Acceso rápido: ")
add_bullet("Complementa el sitio web sin reemplazarlo: el sitio sigue siendo la referencia pública principal.", "Complemento: ")

add_sub("5.3 Estructura propuesta del ebook")
add_bullet("Pantalla de bienvenida con logo de la Cámara y acceso a la guía.", "Inicio: ")
add_bullet(
    "iconos grandes: Bodegas, Aceiteras, Gastronomía, Alojamientos, Actividades, "
    "Mapa, Novedades, Quiénes Somos, Contacto.",
    "Menú principal (hub): ",
)
add_bullet("Cada rubro con listado de lugares, foto, descripción, teléfono y enlaces.", "Secciones: ")
add_bullet("Mapa con ubicación de los emprendimientos y enlace a Google Maps.", "Mapa integrado: ")
add_bullet("Bloque de novedades sincronizado con la sección de la página principal.", "Novedades: ")
add_bullet("Datos de contacto de la Cámara (correo, Instagram, etc.).", "Contacto: ")

add_sub("5.4 Cómo se publica y accede")
add_para(
    "El ebook se publicará como un sitio liviano en un subdominio o subcarpeta "
    "(por ejemplo guia.turismopocito.com o turismopocito.com/guia), compatible "
    "con el hosting actual (donweb / cPanel), sin necesidad de servidores complejos."
)
add_bullet("Enlace público para compartir en carteles, QR en eventos y redes.", "Acceso: ")
add_bullet("Diseño responsive: se adapta a cualquier pantalla.", "Celular primero: ")
add_bullet("Actualización del contenido alineada con el sitio web y las novedades.", "Sincronización: ")

add_sub("5.5 Diferencia entre sitio web y ebook")
add_table(
    ["Aspecto", "Sitio web reformado", "Ebook interactivo"],
    [
        ("Uso principal", "Referencia pública completa", "Consulta rápida y difusión"),
        ("Navegación", "Varias páginas y secciones", "Menú con iconos, pocos clics"),
        ("Novedades", "Bloque en portada + archivo", "Misma info, vista compacta"),
        ("Ideal para", "Búsquedas en Google, visita general", "Eventos, QR, compartir enlace"),
    ],
    [Inches(1.3), Inches(2.3), Inches(2.3)],
)

divider()

# ======================= 6. ALCANCE Y ENTREGABLES =======================
add_heading("6. Alcance del proyecto y entregables")
add_table(
    ["Entregable", "Incluye"],
    [
        (
            "Reforma del sitio web",
            "Rediseño visual, optimización de velocidad, nueva portada, mapa mejorado, "
            "páginas de rubros actualizadas, SEO básico y publicación en turismopocito.com",
        ),
        (
            "Sección de Novedades",
            "Bloque en portada, archivo de novedades, panel de administración con credenciales, "
            "editor de texto, carga de imágenes y manual de uso para el equipo",
        ),
        (
            "Ebook interactivo",
            "Guía digital con menú por iconos, mismos datos del sitio, mapa, contacto, "
            "novedades y publicación en subdominio o subcarpeta",
        ),
        (
            "Documentación y puesta en marcha",
            "Manual para publicar novedades, credenciales de acceso, despliegue en hosting "
            "y acompañamiento en la primera publicación",
        ),
    ],
    [Inches(1.8), Inches(4.2)],
)

divider()

# ======================= 7. INVERSIÓN =======================
add_heading("7. Inversión total")
add_para(
    "El valor del desarrollo completo —reforma de la página web, sección de Novedades "
    "con sistema de publicación por usuario autorizado y ebook interactivo— es:",
    bold=True,
)

precio = doc.add_paragraph()
precio.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = precio.add_run("$ 500.000")
r.bold = True
r.font.size = Pt(22)
r.font.color.rgb = VINO

subp = doc.add_paragraph()
subp.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = subp.add_run("(quinientos mil pesos argentinos)")
r.italic = True
r.font.size = Pt(12)
r.font.color.rgb = GRIS

doc.add_paragraph()
add_sub("Desglose orientativo")
add_table(
    ["Componente", "Descripción", "Valor referencia"],
    [
        ("Reforma web", "Diseño, rendimiento, estructura, mapa, SEO", "$ 280.000"),
        ("Novedades + panel", "Sección pública + administración con credenciales", "$ 120.000"),
        ("Ebook interactivo", "Guía digital, hub, secciones, mapa, despliegue", "$ 100.000"),
        ("TOTAL", "Proyecto completo", "$ 500.000"),
    ],
    [Inches(1.5), Inches(3.2), Inches(1.3)],
)

add_para(
    "Los montos del desglose son referenciales para entender la distribución del "
    "presupuesto; el contrato es por el total del proyecto ($ 500.000).",
    italic=True,
)

add_sub("Qué incluye el precio")
add_bullet("Desarrollo, diseño e implementación de los tres componentes.")
add_bullet("Publicación en el hosting actual (donweb).")
add_bullet("Panel de novedades con al menos un usuario administrador configurado.")
add_bullet("Manual de uso para publicar novedades.")
add_bullet("Período de ajustes menores post-lanzamiento acordado al cerrar el proyecto.")

add_sub("Qué no incluye (salvo acuerdo aparte)")
add_bullet("Renovación anual del dominio o del plan de hosting.")
add_bullet("Fotografía profesional o redacción de textos extensos (se trabaja con material provisto por la Cámara).")
add_bullet("Nuevas secciones o funcionalidades fuera de este alcance.")

divider()

# ======================= 8. CRONOGRAMA =======================
add_heading("8. Cronograma sugerido")
add_table(
    ["Etapa", "Actividad", "Duración estimada"],
    [
        ("1", "Relevamiento de contenido y aprobación de diseño", "1 semana"),
        ("2", "Reforma del sitio web (desarrollo y pruebas)", "3–4 semanas"),
        ("3", "Sección de Novedades y panel de administración", "2 semanas"),
        ("4", "Ebook interactivo y sincronización de datos", "2 semanas"),
        ("5", "Publicación, capacitación y entrega de manuales", "1 semana"),
    ],
    [Inches(0.6), Inches(3.8), Inches(1.6)],
)
add_para(
    "Duración total estimada: 8 a 10 semanas desde la aprobación y entrega de "
    "materiales (textos, fotos, logos).",
    italic=True,
)

divider()

# ======================= 9. PRÓXIMOS PASOS =======================
add_heading("9. Próximos pasos")
add_bullet("Revisar y aprobar esta propuesta.", "1. ")
add_bullet("Confirmar el alcance y el valor de $ 500.000.", "2. ")
add_bullet("Designar a la persona que tendrá credenciales para publicar novedades.", "3. ")
add_bullet("Reunir textos, fotos y datos actualizados de emprendimientos.", "4. ")
add_bullet("Firmar acuerdo e iniciar la Etapa 1 (relevamiento y diseño).", "5. ")

doc.add_paragraph()
cierre = doc.add_paragraph()
r = cierre.add_run(
    "El objetivo es que la Cámara de Turismo de Pocito cuente con una presencia "
    "digital moderna, rápida y fácil de actualizar: un sitio web reformado, novedades "
    "al alcance de un clic para el visitante y un ebook interactivo para llevar "
    "Pocito a donde haga falta — todo por una inversión única de $ 500.000."
)
r.italic = True
r.font.color.rgb = VINO
r.font.size = Pt(11)

OUTPUT = "Propuesta_Mejoras_Turismo_Pocito.docx"
doc.save(OUTPUT)
print(f"Documento generado: {OUTPUT}")
