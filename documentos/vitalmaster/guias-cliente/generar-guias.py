import csv, sys, os
from reportlab.lib.pagesizes import letter
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
                                Image, PageBreak, KeepTogether)
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import cm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

BASE = sys.argv[1]
OUT = os.path.join(BASE, '12-Guias-para-el-cliente')
os.makedirs(OUT, exist_ok=True)
LOGO = os.path.join(BASE, '6-Marca', 'logo.png')

_W = 'C:/Windows/Fonts/'
_L = '/usr/share/fonts/truetype/liberation/'
if os.path.exists(_W + 'arial.ttf'):
    pdfmetrics.registerFont(TTFont('A', _W + 'arial.ttf')); pdfmetrics.registerFont(TTFont('AB', _W + 'arialbd.ttf'))
else:
    pdfmetrics.registerFont(TTFont('A', _L + 'LiberationSans-Regular.ttf')); pdfmetrics.registerFont(TTFont('AB', _L + 'LiberationSans-Bold.ttf'))
IMG = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'img')
def foto(nombre, ancho=17.0, pie_txt=''):
    from reportlab.lib.utils import ImageReader
    ruta = os.path.join(IMG, nombre)
    if not os.path.exists(ruta): return []
    w, hh = ImageReader(ruta).getSize()
    alto = ancho * hh / w
    if alto > 11.5: ancho, alto = ancho * 11.5 / alto, 11.5
    el = [Image(ruta, width=ancho * cm, height=alto * cm)]
    if pie_txt: el.append(Paragraph(pie_txt, st['small']))
    return [KeepTogether(el), Spacer(1, 8)]
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily('A', normal='A', bold='AB', italic='A', boldItalic='AB')

VERDE = colors.HexColor('#2E6B3A')
VERDE_CLARO = colors.HexColor('#EAF3EC')
GRIS = colors.HexColor('#5A5A5A')
AMBAR = colors.HexColor('#FFF4DC')
AMBAR_B = colors.HexColor('#C98A12')
LINEA = colors.HexColor('#D5DDD7')

st = {
    'h1': ParagraphStyle('h1', fontName='AB', fontSize=22, leading=27, textColor=VERDE, spaceAfter=4),
    'sub': ParagraphStyle('sub', fontName='A', fontSize=11.5, leading=16, textColor=GRIS, spaceAfter=14),
    'h2': ParagraphStyle('h2', fontName='AB', fontSize=14.5, leading=19, textColor=VERDE, spaceBefore=14, spaceAfter=6),
    'p': ParagraphStyle('p', fontName='A', fontSize=10.5, leading=15, spaceAfter=6),
    'cell': ParagraphStyle('cell', fontName='A', fontSize=9.3, leading=12.5),
    'cellb': ParagraphStyle('cellb', fontName='AB', fontSize=9.3, leading=12.5),
    'head': ParagraphStyle('head', fontName='AB', fontSize=9.3, leading=12.5, textColor=colors.white),
    'box': ParagraphStyle('box', fontName='A', fontSize=10, leading=14),
    'small': ParagraphStyle('small', fontName='A', fontSize=8.5, leading=11, textColor=GRIS),
}

def P(t, s='p'): return Paragraph(t, st[s])

def tabla(filas, anchos, total=False):
    data = [[P(c, 'head') for c in filas[0]]]
    for i, f in enumerate(filas[1:]):
        estilo = 'cellb' if (total and i == len(filas) - 2) else 'cell'
        data.append([P(str(c), estilo) for c in f])
    t = Table(data, colWidths=[a * cm for a in anchos], repeatRows=1)
    ts = [('BACKGROUND', (0, 0), (-1, 0), VERDE),
          ('VALIGN', (0, 0), (-1, -1), 'TOP'),
          ('LINEBELOW', (0, 1), (-1, -1), 0.5, LINEA),
          ('TOPPADDING', (0, 0), (-1, -1), 5), ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
          ('LEFTPADDING', (0, 0), (-1, -1), 6), ('RIGHTPADDING', (0, 0), (-1, -1), 6)]
    for r in range(1, len(data)):
        if r % 2 == 0: ts.append(('BACKGROUND', (0, r), (-1, r), VERDE_CLARO))
    if total: ts.append(('BACKGROUND', (0, len(data) - 1), (-1, len(data) - 1), colors.HexColor('#D6E8DA')))
    t.setStyle(TableStyle(ts))
    return t

def caja(texto, tipo='info'):
    fondo, borde = (VERDE_CLARO, VERDE) if tipo == 'info' else (AMBAR, AMBAR_B)
    t = Table([[P(texto, 'box')]], colWidths=[17.4 * cm])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), fondo),
                           ('LINEBEFORE', (0, 0), (0, -1), 3, borde),
                           ('TOPPADDING', (0, 0), (-1, -1), 8), ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
                           ('LEFTPADDING', (0, 0), (-1, -1), 10), ('RIGHTPADDING', (0, 0), (-1, -1), 10)]))
    return KeepTogether([Spacer(1, 4), t, Spacer(1, 8)])

def lista(items):
    return [P('&bull;&nbsp; ' + i) for i in items]

def pie(canvas, doc, titulo):
    canvas.saveState()
    canvas.setFillColor(VERDE)
    canvas.rect(0, letter[1] - 0.45 * cm, letter[0], 0.45 * cm, stroke=0, fill=1)
    canvas.setFont('A', 8); canvas.setFillColor(GRIS)
    canvas.drawString(2 * cm, 1.2 * cm, 'VitalMaster Colombia  ·  ' + titulo + '  ·  Diciembre 2026')
    canvas.drawRightString(letter[0] - 2 * cm, 1.2 * cm, 'Página %d' % doc.page)
    canvas.restoreState()

def portada(titulo, subtitulo):
    out = []
    if os.path.exists(LOGO):
        img = Image(LOGO); r = img.imageWidth / img.imageHeight
        img.drawHeight = 1.8 * cm; img.drawWidth = 1.8 * cm * r; img.hAlign = 'LEFT'
        out += [img, Spacer(1, 10)]
    out += [P(titulo, 'h1'), P(subtitulo, 'sub')]
    return out

def construir(nombre, titulo_pie, historia):
    ruta = os.path.join(OUT, nombre)
    doc = SimpleDocTemplate(ruta, pagesize=letter, leftMargin=2 * cm, rightMargin=2 * cm,
                            topMargin=1.8 * cm, bottomMargin=2 * cm, title=titulo_pie, author='VitalMaster Colombia')
    f = lambda c, d: pie(c, d, titulo_pie)
    doc.build(historia, onFirstPage=f, onLaterPages=f)
    print('OK', ruta)

def pesos(n): return '$' + f'{n:,.0f}'.replace(',', '.')

# ---------------- PRESUPUESTO ----------------
META = [('Vender · Mensajes a WhatsApp', 7000), ('Catálogo · Anuncios de productos', 4000),
        ('Recordar · Remarketing', 3700), ('Sedes y marca · Alcance local', 3700)]
GOOG = [('Catálogo · Búsquedas por molestia y producto', 9000), ('Sedes · Tienda naturista cerca', 3000)]
YT = 3000
tm = sum(v for _, v in META); tg = sum(v for _, v in GOOG)

# ================= GUÍA 1: GOOGLE =================
h = portada('Guía 1 · Google: medición y presencia',
            'Lo que ya quedó listo en Google para VitalMaster, para qué sirve cada herramienta y qué falta. '
            'Escrita para leerse en 5 minutos, sin términos técnicos.')
h += [P('En pocas palabras', 'h2'),
      P('Ya tenemos cómo <b>medir</b> todo lo que pasa en el catálogo (<b>catalogovitalmaster.com</b>): cuántas personas entran, '
        'de dónde vienen y cuántas tocan el botón de WhatsApp o llaman. Esto es lo que nos permite saber qué anuncio vende y '
        'cuál no, y no gastar plata a ciegas.'),
      P('Qué quedó hecho', 'h2'),
      tabla([['Herramienta', 'Para qué le sirve a VitalMaster', 'Estado'],
             ['<b>Google Tag Manager</b><br/>GTM-WX7PB9BF', 'Es la "caja de control" instalada en el catálogo. Desde ahí se agregan las mediciones sin tocar la página.', '<b>Listo</b> e instalado en el catálogo'],
             ['<b>Google Analytics 4</b><br/>G-VX9MPSWYX1', 'Cuenta visitas, muestra de dónde llegan (Google, Facebook, Instagram, Maps) y cuántas personas tocan WhatsApp o llaman.', '<b>Listo</b>. Mide los toques a WhatsApp y a llamar. Guarda datos 14 meses.'],
             ['<b>Google Search Console</b>', 'Muestra cómo aparece el catálogo en las búsquedas de Google y avisa si hay páginas con problemas.', '<b>En proceso</b>: propiedad creada. La agencia termina la verificación y envía el mapa del sitio. No necesita nada de ustedes.'],
             ['<b>Google Maps</b><br/>Sede Medellín (Laureles)', 'Que quien busca la tienda en el mapa pueda abrir el catálogo y dejar reseñas.', '<b>Listo</b>: enlace al catálogo enviado y enlace para pedir reseñas creado.'],
             ['<b>Google Ads</b><br/>Cuenta 139-737-9729', 'La cuenta desde donde se pagan los anuncios de Google.', '<b>Creada</b>, sin tarjeta. Las campañas están listas (ver Guía 3).']],
            [4.2, 7.6, 5.6]),
      P('Cómo sabemos de dónde llega cada cliente', 'h2'),
      P('Todos los enlaces de los anuncios llevan una "etiqueta" invisible (se llama UTM). Así, cuando alguien entra al catálogo, '
        'Analytics anota si vino de un anuncio de Facebook, de Instagram, de Google o del perfil de Maps, y de cuál anuncio exactamente. '
        'Esa misma información llega al CRM (Guía 4) junto con el cliente.'),
      P('Lo que se mide automáticamente', 'h2')]
h += lista(['<b>Visitas al catálogo</b> y a cada producto o tratamiento.',
            '<b>Toques al botón de WhatsApp</b> (evento <i>whatsapp_click</i>): es la acción más importante.',
            '<b>Toques al botón de llamar</b> (evento <i>phone_click</i>).',
            '<b>Origen</b> de cada visita: buscador, red social, anuncio o Maps.'])
h += [P('Una tarea fácil para ustedes: pedir reseñas', 'h2'),
      P('Las reseñas en Google ayudan a que la sede aparezca primero cuando alguien busca "tienda naturista". '
        'Después de cada venta, envíen este enlace por WhatsApp al cliente:'),
      caja('<b>https://g.page/r/CekfmILLexsdEBM/review</b><br/>Mensaje sugerido: "Gracias por su compra en VitalMaster. '
           'Si le gustó la atención, nos ayuda mucho dejando una reseña aquí:" + el enlace.'),
      P('Qué sigue', 'h2')]
h += lista(['La agencia termina Search Console: verificación, mapa del sitio y solicitud de indexación de las páginas principales.',
            'Se registra el catálogo en Bing (el buscador de Microsoft), que copia lo de Google.',
            'Perfiles de Google Maps de las otras 3 sedes (Manizales, Pereira, Rionegro).'])
h += [caja('<b>De ustedes no se necesita nada para esta parte</b>, salvo pedir reseñas. Todo lo que es medición queda funcionando solo.')]
h += [caja('Las capturas de Analytics, Tag Manager y Google Maps se agregan en la reunión de entrega, con la sesión de VitalMaster abierta (son cuentas privadas del cliente).')]
construir('Guia-1-Google-medicion-y-presencia.pdf', 'Guía 1 · Google', h)

# ================= GUÍA 2: META =================
h = portada('Guía 2 · Anuncios en Facebook e Instagram',
            'Cómo quedaron organizados los anuncios de VitalMaster en Meta, cuánto cuestan al día y al mes, y qué esperar.')
h += [P('En pocas palabras', 'h2'),
      P('Quedaron <b>4 campañas</b> con <b>23 anuncios</b>, todas <b>en borrador</b>: están completas pero apagadas. No gastan '
        'un peso hasta que ustedes agreguen el método de pago y den el visto bueno.'),
      P('Cómo funciona, del anuncio a la venta', 'h2'),
      tabla([['1. Ve el anuncio', '2. Escribe', '3. El asesor atiende', '4. Queda en el CRM'],
             ['En Facebook o Instagram ve un tratamiento con su precio.', 'Un toque abre el chat con un mensaje ya escrito: el asesor sabe qué anuncio vio.',
              'Explica cómo se toma, confirma el pedido o lo invita a la sede.', 'El cliente queda anotado con el anuncio que lo trajo.']],
            [4.35, 4.35, 4.35, 4.35]),
      P('Las 4 campañas', 'h2'),
      tabla([['Campaña', 'Para qué sirve', 'A quién le llega', 'Anuncios'],
             ['<b>Vender</b><br/>Mensajes a WhatsApp', 'La principal. Muestra cada molestia con su tratamiento, precio y ahorro, y lleva al chat.',
              'Colombia, según la molestia: Articular 45+, Digestión 30+, Próstata (hombres 50+), Menopausia (mujeres 44-62), Tratamientos 35+.', '20 (5 grupos)'],
             ['<b>Catálogo</b><br/>Anuncios de productos', 'Muestra automáticamente los productos con foto y precio, tomados del catálogo. Hay un grupo de todo el catálogo y otro solo de la línea digestiva (17 productos).',
              'Colombia, adultos.', '2'],
             ['<b>Recordar</b><br/>Remarketing', 'Vuelve a mostrar los tratamientos a quien ya visitó el catálogo en los últimos 60 días y no escribió. Es la más barata por venta.',
              'Solo personas que ya entraron al catálogo.', '1 (carrusel de 8)'],
             ['<b>Sedes y marca</b><br/>Alcance local', 'Que en las 4 ciudades conozcan las sedes. Video "Visítenos".',
              'Medellín, Manizales, Pereira y Rionegro (40 km alrededor).', '1 (video)']],
            [3.4, 6.2, 5.6, 2.2]),
      P('Cuánto se invierte', 'h2'),
      tabla([['Campaña', 'Al día', 'Al mes (30 días)']] +
            [[n, pesos(v), pesos(v * 30)] for n, v in META] +
            [['<b>Total Meta</b>', pesos(tm), pesos(tm * 30)]],
            [9.4, 3.8, 4.2], total=True),
      caja('<b>Por qué Recordar y Sedes quedaron en $3.700 y no en $2.000:</b> Meta no deja crear esos grupos con menos de $3.646 '
           'al día. Por eso se subieron al mínimo que permite. Si quieren bajar el total, se puede dejar una de las dos apagada al inicio.', 'aviso'),
      P('El dinero de la pauta se paga directamente a Meta con la tarjeta de VitalMaster. Es aparte del valor del servicio de la agencia.', 'small'),
      P('Qué esperar', 'h2')]
h += lista(['<b>Semanas 1 y 2 (aprendizaje):</b> Meta prueba cada anuncio con distintas personas. Los resultados suben y bajan; es normal. No conviene cambiar nada en estos días.',
            '<b>Semanas 3 y 4:</b> Meta ya pone más dinero en los anuncios que traen mensajes más baratos. Ahí se ve qué molestia y qué pieza venden mejor.',
            '<b>Desde el mes 2:</b> se apagan los anuncios que no traen mensajes, se refuerzan los que sí y, si conviene, se sube el presupuesto de lo que vende.',
            '<b>Lo que vamos a medir:</b> cuántos mensajes llegan, cuánto cuesta cada mensaje y, con el CRM, cuántos terminan en venta.'])
h += [P('Reglas de Meta para productos de salud (ya aplicadas)', 'h2')]
h += lista(['Se dice "apoyo natural", nunca "cura", "elimina" o "quita el dolor".',
            'No se le pregunta a la persona por su enfermedad ("¿Sufre de...?").',
            'Sin fotos de antes y después.',
            'No se anuncian productos para cáncer, tiroides, diabetes ni hipertensión.'])
h += [P('Lo que ya quedó configurado', 'h2')]
h += lista(['Portafolio comercial, cuenta publicitaria (en pesos, hora de Bogotá), página de Facebook e Instagram conectados.',
            'Píxel instalado: Meta sabe quién visitó el catálogo, y así funciona Remarketing.',
            'Catálogo de 65 productos que se actualiza solo todos los días con los precios de la página.',
            'Cada anuncio tiene su propio saludo en el chat y su etiqueta para saber de dónde vino el cliente.'])
h += [P('Lo que falta y depende de ustedes', 'h2'),
      tabla([['Pendiente', 'Por qué', 'Cómo'],
             ['<b>Método de pago</b> en Meta', 'Sin él, los anuncios no se pueden encender.', 'Configuración de pagos de la cuenta publicitaria, con la tarjeta de VitalMaster.'],
             ['<b>Conectar WhatsApp</b> 318 861 7668', 'Meta envía un código a ese celular. Mientras tanto, los mensajes llegan por Messenger e Instagram.', 'En una llamada corta con la agencia: ustedes leen el código y nosotros cambiamos el destino a WhatsApp.'],
             ['<b>Aprobar</b> los anuncios', 'Nada se enciende sin su visto bueno.', 'Revisar los anuncios con la agencia y dar el OK.'],
             ['<b>Videos</b> pendientes', 'Algunos anuncios están listos para video y hoy usan imagen.', 'Enviar los videos cuando estén grabados.']],
            [4.2, 6.2, 7.0])]
h += [PageBreak(), P('Así se verán los anuncios', 'h2'), P('Una muestra por campaña. Vista de referencia; el aspecto final lo da Meta.', 'small')]
for n, t in [('vender.png', 'Vender · Mensajes a WhatsApp'), ('catalogo.png', 'Catálogo'), ('recordar.png', 'Recordar (Remarketing)'), ('sedes.png', 'Sedes')]:
    h += foto(n, 8.5, t)
construir('Guia-2-Anuncios-Meta.pdf', 'Guía 2 · Meta', h)

# ================= GUÍA 3: GOOGLE ADS =================
rows = list(csv.DictReader(open(os.path.join(BASE, '4-Google-Ads-campanas', 'google-ads-editor.csv'), encoding='utf-8-sig')))
grupos = {}
for x in rows:
    if x['Ad Group']:
        g = grupos.setdefault((x['Campaign'], x['Ad Group']), {'kw': [], 'h': ''})
        if x['Keyword']: g['kw'].append(x['Keyword'])
        if x['Headline 1']: g['h'] = x['Headline 1'] + ' · ' + x['Headline 2']
neg = sum(1 for _ in csv.DictReader(open(os.path.join(BASE, '4-Google-Ads-campanas', 'google-negativas.csv'), encoding='utf-8-sig')))
def filas_de(prefijo):
    return [[k[1], '<br/>'.join('"' + w + '"' for w in v['kw'][:3]), str(len(v['kw'])), v['h']] for k, v in grupos.items() if k[0].startswith(prefijo)]
cat = filas_de('VM | Catálogo'); sed = filas_de('VM | Sedes')
kw_total = sum(len(v['kw']) for v in grupos.values())

h = portada('Guía 3 · Anuncios en Google (Google Ads)',
            'Cómo quedan las campañas de Google, qué búsquedas cubren, cuánto cuestan y qué falta para encenderlas.')
h += [P('En pocas palabras', 'h2'),
      P('Los anuncios de Google le aparecen a quien <b>ya está buscando</b> algo: "remedio natural para la gastritis" o "tienda naturista en Pereira". '
        'Por eso es la pauta que más rápido trae clientes con intención de compra.'),
      P(f'Quedaron preparadas <b>2 campañas</b> con <b>{len(grupos)} grupos de anuncios</b> y <b>{kw_total} búsquedas</b>, '
        f'más <b>{neg} palabras excluidas</b> (como "gratis", "receta casera" o "cómo hacer") para no pagar por clics que no compran.'),
      caja('<b>Estado:</b> las campañas están escritas y listas para subir, en <b>pausa</b>. Se cargan en la cuenta 139-737-9729 apenas '
           'esté la tarjeta. Google no deja guardarlas sin facturación, por eso todavía no aparecen dentro de la cuenta.', 'aviso'),
      P('Campaña 1 · Catálogo: búsquedas por molestia y producto', 'h2'),
      P('Para toda Colombia. Cada grupo lleva a la página del tratamiento en el catálogo, donde está el botón de WhatsApp.'),
      tabla([['Grupo', 'Ejemplos de búsqueda', 'Búsquedas', 'Así se ve el anuncio']] + cat, [3.6, 5.6, 1.9, 6.3]),
      P('Campaña 2 · Sedes: tienda naturista cerca', 'h2'),
      P('Solo a 15 km de cada sede (Medellín-Laureles, Pereira, Manizales y Rionegro). Muestra dirección y horario, y lleva a la página de la sede.'),
      tabla([['Grupo', 'Ejemplos de búsqueda', 'Búsquedas', 'Así se ve el anuncio']] + sed, [3.6, 5.6, 1.9, 6.3]),
      P('Cuánto se invierte', 'h2'),
      tabla([['Campaña', 'Al día', 'Al mes (30 días)']] +
            [[n, pesos(v), pesos(v * 30)] for n, v in GOOG] +
            [['YouTube · videos cortos (cuando estén los videos)', pesos(YT), pesos(YT * 30)],
             ['<b>Total Google</b>', pesos(tg + YT), pesos((tg + YT) * 30)]],
            [9.4, 3.8, 4.2], total=True),
      P('Google cobra solo cuando alguien hace clic en el anuncio. La estrategia es "conseguir la mayor cantidad de clics" con ese presupuesto. '
        'La pauta se paga directamente a Google con la tarjeta de VitalMaster, aparte del servicio de la agencia.', 'small'),
      P('Inversión total en pauta (Meta + Google)', 'h2'),
      tabla([['Plataforma', 'Al día', 'Al mes (30 días)'],
             ['Meta (Facebook e Instagram) · Guía 2', pesos(tm), pesos(tm * 30)],
             ['Google (búsquedas)', pesos(tg), pesos(tg * 30)],
             ['YouTube (cuando estén los videos)', pesos(YT), pesos(YT * 30)],
             ['<b>Total</b>', pesos(tm + tg + YT), pesos((tm + tg + YT) * 30)]],
            [9.4, 3.8, 4.2], total=True),
      P('Qué esperar', 'h2')]
h += lista(['<b>Primeros días:</b> Google revisa y aprueba los anuncios (puede tardar hasta 1 día hábil).',
            '<b>Semanas 1 a 3:</b> se revisan las búsquedas reales que trajeron clics y se excluyen las que no sirven.',
            '<b>Desde el mes 2:</b> se mueve presupuesto a los grupos que traen más toques a WhatsApp (se ve en Analytics, Guía 1).'])
h += [P('Cómo se encienden, paso a paso', 'h2')]
h += lista(['<b>1. Ustedes</b> agregan la tarjeta en Google Ads (hay un tutorial con imágenes: "Tutorial Google Ads para el cliente").',
            '<b>2. Ustedes</b> invitan a la agencia como administradora (nosotros les pasamos el correo).',
            '<b>3. La agencia</b> sube las 2 campañas con todas sus búsquedas y anuncios, en pausa.',
            '<b>4. Juntos</b> las revisamos y, con su OK, se encienden.'])
h += [P('Así se verán en Google', 'h2'), P('Vista de referencia de dos anuncios de búsqueda.', 'small')]
h += foto('ad0.png', 15) + foto('ad8.png', 15)
construir('Guia-3-Anuncios-Google-Ads.pdf', 'Guía 3 · Google Ads', h)

# ================= GUÍA 4: CRM =================
h = portada('Guía 4 · El CRM de VitalMaster',
            'Dónde queda cada cliente, cómo se reparten los chats entre las asesoras y cómo se sigue un pedido hasta la entrega.')
h += [P('En pocas palabras', 'h2'),
      P('El CRM es la libreta de clientes de VitalMaster, pero automática. Cada persona que escribe o visita el catálogo queda anotada '
        '<b>con el anuncio que la trajo</b>. Así sabemos qué anuncio vende de verdad y no solo cuál trae mensajes.'),
      caja('<b>Entrada:</b> catalogovitalmaster.com/crm<br/>Cada asesora entra con su propio usuario y contraseña (se entregan aparte, nunca por este documento).'),
      P('Las secciones del CRM', 'h2'),
      tabla([['Sección', 'Para qué sirve'],
             ['<b>Página web</b>', 'Muestra las visitas al catálogo: qué productos miraron y de qué anuncio llegaron.'],
             ['<b>En vivo</b>', 'Quién está mirando el catálogo en este momento. Útil para saber cuándo llega gente de los anuncios.'],
             ['<b>Pegar chat</b>', 'Se pega una conversación de WhatsApp y el CRM saca solo el nombre, el teléfono, los productos y el pedido.'],
             ['<b>Ventas</b>', 'El tablero de pedidos. Cada pedido se mueve de etapa en etapa hasta <b>Entregado</b>.'],
             ['<b>Mi cuenta y equipo</b>', 'Las asesoras y sus accesos.'],
             ['<b>Configuración</b>', 'Horario de atención, reparto de chats por sede y el asistente de respuestas.']],
            [4.2, 13.2]),
      P('El día a día de una asesora', 'h2')]
h += foto('crm-midia.png', 17, 'Mi día: quién espera respuesta, tareas y seguimientos de hoy.')
h += lista(['<b>1.</b> Llega un chat. Si viene de un anuncio, ya trae el saludo de ese anuncio, así sabe de qué tratamiento hablar.',
            '<b>2.</b> Atiende al cliente por WhatsApp como siempre.',
            '<b>3.</b> Cuando hay pedido, copia la conversación y la pega en <b>Pegar chat</b>. El CRM crea el cliente y el pedido.',
            '<b>4.</b> En <b>Ventas</b> mueve el pedido a medida que avanza, hasta <b>Entregado</b>.',
            '<b>5.</b> Al entregar, envía el enlace de reseñas de Google (Guía 1).'])
h += [PageBreak(), P('Las pantallas principales', 'h2')]
for n, t in [('crm-web.png', 'Página web: personas que preguntaron, armaron pedido o dejaron su número.'), ('crm-vivo.png', 'En vivo: quién mira el catálogo ahora.'), ('crm-pegar.png', 'Pegar chat: se pega la conversación y el CRM saca los datos.'), ('crm-ventas.png', 'Ventas: tablero de pedidos hasta Entregado (ejemplo con datos de muestra).'), ('crm-reparto.png', 'Reparto: quién atiende cada etapa.')]:
    h += foto(n, 16, t)
h += [P('Configuración acordada', 'h2'),
      tabla([['Ajuste', 'Valor'],
             ['Horario de atención', 'Lunes a sábado de 8:00 a.m. a 4:00 p.m. (hora de Colombia). El sábado hasta las 12:00 m. lo maneja cada asesora: el CRM permite un solo horario para todos los días.'],
             ['Reparto de chats', 'Por etapa: Prospección recibe las consultas nuevas, Ventas asesora y cotiza, Cierre confirma, cobra y entrega. Regla: clientes de Medellín al equipo de Medellín.'],
             ['Asistente de respuestas', 'Con las indicaciones de la tienda cargadas. <b>Queda apagado</b> hasta que VitalMaster active su propia clave.']],
            [4.6, 12.8]),
      P('Equipo de asesoras', 'h2'),
      tabla([['Nombre', 'Sede', 'Función'], ['Asesor 1 (usuario asesor1)', 'Medellín', 'Prospección'], ['Asesor 2 (usuario asesor2)', 'Medellín', 'Ventas'], ['Asesor 3 (usuario asesor3)', 'Medellín', 'Cierre']], [6.4, 5.0, 6.0]),
      P('Los usuarios y contraseñas se entregan a cada asesora por separado.', 'small'),
      P('Buenas prácticas', 'h2')]
h += lista(['Pegar <b>todos</b> los chats que terminan en venta: si no se pegan, no sabemos qué anuncio vendió.',
            'Mover los pedidos en <b>Ventas</b> el mismo día.',
            'No compartir usuarios entre asesoras: así cada venta queda a nombre de quien la hizo.'])
construir('Guia-4-CRM.pdf', 'Guía 4 · CRM', h)
