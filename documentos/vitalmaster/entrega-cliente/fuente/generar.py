"""Genera los 4 informes de entrega de VitalMaster en formato celular (HTML -> PDF).
Uso: python3 generar.py <carpeta_salida>   (las imágenes van en ./img)"""
import os, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else AQUI

CSS = """
@page { size: 540px 960px; margin: 0 }
* { box-sizing: border-box }
body { margin: 0; font-family: 'Liberation Sans', Arial, sans-serif; color: #1d2a22; }
.pg { width: 540px; height: 960px; padding: 46px 40px; page-break-after: always; overflow: hidden; position: relative; background: #fff }
.pg:last-child { page-break-after: auto }
.cover { background: linear-gradient(160deg,#0f3d26,#2E6B3A 60%,#4a8f57); color: #fff; display: flex; flex-direction: column; justify-content: center }
.cover img.logo { width: 150px; background: #fff; border-radius: 22px; padding: 14px; margin-bottom: 40px }
.cover h1 { font-size: 50px; line-height: 1.08; margin: 0 0 22px; color:#fff }
.cover p { font-size: 25px; line-height: 1.35; opacity: .93; margin: 0 }
.tag { display: inline-block; background: #D9A441; color: #10301e; font-weight: 700; font-size: 18px; padding: 8px 16px; border-radius: 30px; margin-bottom: 22px; letter-spacing: .03em }
h1 { font-size: 40px; line-height: 1.1; color: #2E6B3A; margin: 0 0 16px }
h2 { font-size: 30px; color: #2E6B3A; margin: 0 0 12px }
p, li { font-size: 23px; line-height: 1.38; margin: 0 0 14px }
.big { font-size: 26px }
ul { padding-left: 0; list-style: none; margin: 0 }
li { padding-left: 46px; position: relative; margin-bottom: 16px }
li:before { content: '✔'; position: absolute; left: 0; top: -2px; width: 34px; height: 34px; border-radius: 50%; background: #2E6B3A; color: #fff; font-size: 20px; text-align: center; line-height: 34px }
.box { background: #EAF3EC; border-left: 8px solid #2E6B3A; border-radius: 18px; padding: 18px 20px; margin: 14px 0 }
.gold { background: #FFF4DC; border-left-color: #D9A441 }
.money { background: #10301e; color: #fff; border-radius: 22px; padding: 18px 22px; margin: 12px 0 }
.money b { display: block; font-size: 44px; color: #F0C46B }
.money span { font-size: 21px }
.shot { display: block; margin: 12px auto 0; max-width: 100%; border-radius: 18px; box-shadow: 0 8px 26px rgba(0,0,0,.18); object-fit: contain }
.chips span { display: inline-block; background: #EAF3EC; color: #1f5130; border-radius: 30px; padding: 8px 15px; margin: 0 7px 9px 0; font-size: 19px; font-weight: 700 }
.steps { display: flex; flex-direction: column; gap: 12px; margin-top: 10px }
.step { display: flex; gap: 16px; align-items: center; background: #f4f8f5; border-radius: 18px; padding: 14px 16px }
.step i { flex: none; font-style: normal; width: 54px; height: 54px; border-radius: 50%; background: #2E6B3A; color: #fff; font-size: 26px; font-weight: 700; display: flex; align-items: center; justify-content: center }
.step p { margin: 0; font-size: 21px }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 10px }
.grid2 img { width: 100%; border-radius: 14px; box-shadow: 0 5px 14px rgba(0,0,0,.15) }
.foot { position: absolute; bottom: 18px; left: 40px; right: 40px; font-size: 15px; color: #8a978e; display: flex; justify-content: space-between }
"""


def doc(nombre, titulo, paginas):
    cuerpo = ''
    for i, pg in enumerate(paginas):
        pie = '' if i == 0 else f'<div class="foot"><span>VitalMaster · {titulo}</span><span>{i + 1}/{len(paginas)}</span></div>'
        cuerpo += pg.replace('</section>', pie + '</section>')
    html = f'<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{cuerpo}</body></html>'
    ruta = os.path.join(AQUI, nombre + '.html')
    open(ruta, 'w', encoding='utf-8').write(html)
    return ruta


def portada(etiqueta, titulo, sub):
    return f'<section class="pg cover"><img class="logo" src="img/logo.png"><div><span class="tag">{etiqueta}</span></div><h1>{titulo}</h1><p>{sub}</p></section>'


def pagina(contenido):
    return f'<section class="pg">{contenido}</section>'


def img(n, alto=None):
    st = f' style="max-height:{alto}px;width:auto"' if alto else ''
    return f'<img class="shot" src="img/{n}"{st}>'


def lista(items): return '<ul>' + ''.join(f'<li>{x}</li>' for x in items) + '</ul>'


def pasos(items): return '<div class="steps">' + ''.join(f'<div class="step"><i>{i + 1}</i><p>{x}</p></div>' for i, x in enumerate(items)) + '</div>'


def plata(valor, texto): return f'<div class="money"><b>{valor}</b><span>{texto}</span></div>'


def chips(xs): return '<div class="chips">' + ''.join(f'<span>{x}</span>' for x in xs) + '</div>'


docs = {}

# ---------------- 1. POSICIONAMIENTO ----------------
docs['1-Posicionamiento-y-Google'] = ('Posicionamiento y Google', [
    portada('ENTREGA', 'Posicionamiento en Google', 'Cómo encuentran a VitalMaster en Google y cómo medimos cada visita al catálogo.'),
    pagina('<h1>Todo esto ya está listo</h1>' + lista([
        '<b>151 páginas</b> del catálogo preparadas para salir en Google.',
        '<b>Google Analytics</b> midiendo visitas y toques a WhatsApp.',
        '<b>Google Tag Manager</b> instalado en todo el catálogo.',
        '<b>Google Search Console</b> creado para seguir las búsquedas.',
        '<b>Google Maps</b> con enlace al catálogo y a reseñas.',
        '<b>Píxel de Meta</b> instalado para los anuncios.']) +
        '<div class="box">No tienen que hacer nada técnico. Todo queda funcionando solo.</div>'),
    pagina('<h1>¿Qué es el posicionamiento?</h1><p class="big">Es lograr que, cuando alguien busca en Google <b>"remedio natural para la gastritis"</b> o <b>"tienda naturista en Pereira"</b>, aparezca VitalMaster.</p>'
           '<p>Y aparece <b>sin pagar anuncio</b>: es tráfico gratis que crece mes a mes.</p>' + img('home.png', 470)),
    pagina('<h1>Cada producto tiene su página</h1><p>Con precio, para qué sirve, cómo se toma y botón de WhatsApp. Google la lee y la muestra a quien busca ese producto.</p>' + img('producto.png', 640)),
    pagina('<h1>Artículos y blog</h1><p>Artículos sobre las molestias más buscadas (rodillas, gastritis, colon, sueño…). Cada uno lleva al tratamiento y al WhatsApp.</p>'
           '<div class="box">Todo con la frase <b>"apoyo natural"</b>, sin prometer curas.</div>' + img('blog.png', 520)),
    pagina('<h1>Google Search Console</h1><p class="big">Es el <b>informe que da Google</b> sobre el catálogo.</p>' + lista([
        'Qué buscó la gente antes de entrar.',
        'Cuántas veces salió VitalMaster en Google.',
        'Cuántas personas hicieron clic.',
        'Si alguna página tiene un problema, avisa.']) +
        '<div class="box gold">Con este informe la agencia decide qué artículos escribir y qué páginas mejorar cada mes.</div>'),
    pagina('<h1>Google Analytics</h1><p class="big">Es el <b>contador de visitas</b> del catálogo.</p>' + lista([
        'Cuántas personas entran cada día.',
        'De dónde vienen: Google, Facebook, Instagram o Maps.',
        'Qué productos miran más.',
        'Cuántas tocan <b>WhatsApp</b> o <b>llamar</b>.']) +
        '<h2 style="margin-top:22px">Google Tag Manager</h2><p>Es la <b>caja de control</b> instalada en el catálogo. Por ahí entran todas las mediciones sin tocar la página.</p>'),
    pagina('<h1>Google Maps y reseñas</h1><p>El perfil de la sede Medellín lleva al catálogo, y tenemos un enlace directo para pedir reseñas.</p>'
           '<div class="box"><b>Cómo usarlo:</b> al entregar un pedido, la asesora envía por WhatsApp:<br><br>"Si le gustó la atención, nos ayuda mucho dejando una reseña aquí: g.page/r/CekfmILLexsdEBM/review"</div>'
           '<p>Más reseñas = más arriba en Google Maps.</p>'),
    pagina('<h1>¿Y ahora qué sigue?</h1>' + pasos([
        'Google va mostrando las páginas nuevas (toma unas semanas).',
        'Cada mes revisamos Search Console y Analytics.',
        'Escribimos artículos de lo que más busca la gente.',
        'Les mostramos en el informe mensual cuántas visitas y WhatsApp llegaron.']) +
        '<div class="box gold" style="margin-top:20px">De su parte solo una cosa: <b>pedir reseñas</b> a los clientes contentos.</div>'),
])

# ---------------- 2. META ----------------
META = [
    ('A', 'Vender', '$7.000', 'Que la persona <b>escriba por WhatsApp</b> para pedir su tratamiento.', 'vender.png',
     ['Rodillas y articulaciones · 45+', 'Digestión · 30+', 'Hombres 50+ · Próstata', 'Mujeres 45-60 · Menopausia', 'Tratamientos · 35+']),
    ('B', 'Catálogo', '$4.000', 'Mostrar los <b>productos con su precio</b>, como una vitrina. Al tocar, abre el catálogo.', 'catalogo.png',
     ['Catálogo completo · 30+', 'Digestión · 30+']),
    ('C', 'Recordar', '$3.700', 'Volver a mostrar el anuncio a quien <b>ya visitó el catálogo</b> y no escribió.', 'recordar.png',
     ['Visitaron en los últimos 30 a 60 días']),
    ('D', 'Sedes', '$3.700', 'Que la gente <b>cerca de cada sede</b> conozca la tienda y vaya.', 'sedes.png',
     ['Medellín', 'Manizales', 'Pereira', 'Rionegro']),
]
p_meta = [
    portada('ENTREGA', 'Campañas en Facebook e Instagram', 'Las 4 campañas de VitalMaster: qué busca cada una, a quién le aparece y cuánto invierte por día.'),
    pagina('<h1>Ya están montadas</h1>' + lista([
        '<b>4 campañas</b> creadas en la cuenta de VitalMaster.',
        '<b>23 anuncios</b> con diseño y textos listos.',
        '<b>Catálogo de 65 productos</b> conectado, con precios.',
        '<b>Píxel</b> instalado en el catálogo.',
        'Cada anuncio trae su propio saludo al chat.']) +
        plata('$18.400 al día', 'Inversión diaria de las 4 campañas juntas. Ustedes deciden cuántos días las dejan encendidas.')),
    pagina('<h1>¿Dónde aparecen?</h1><p class="big">En el celular de las personas, mientras usan Facebook e Instagram:</p>' + lista([
        '<b>Inicio (feed):</b> entre las publicaciones de amigos.',
        '<b>Historias:</b> en pantalla completa, entre historias.',
        '<b>Reels:</b> entre los videos cortos.']) + '<div class="grid2">' + ''.join(f'<img src="img/{n}">' for n in ['01-articular.jpg', '02-ulsebiden.jpg']) + '</div>'),
    pagina('<h1>Del anuncio a la venta</h1>' + pasos([
        'La persona ve el anuncio con el tratamiento y su precio.',
        'Toca el botón y se abre el chat con un mensaje ya escrito.',
        'La asesora la atiende y confirma el pedido.',
        'Queda en el CRM con el anuncio que la trajo.'])),
]
for letra, nom, dia, obj, imgn, pub in META:
    p_meta.append(pagina(f'<span class="tag">CAMPAÑA {letra}</span><h1>{nom}</h1><p class="big"><b>Objetivo:</b> {obj}</p>' +
                         plata(f'{dia} al día', 'Inversión diaria de esta campaña') + '<p><b>A quién le aparece:</b></p>' + chips(pub)))
    p_meta.append(pagina(f'<span class="tag">CAMPAÑA {letra} · {nom.upper()}</span><h2>Así se ve en el celular</h2>' + img(imgn, 720)))
p_meta.insert(6, pagina('<span class="tag">CAMPAÑA A · ANUNCIOS</span><h2>Algunos de los diseños</h2><div class="grid2">' +
                        ''.join(f'<img src="img/{n}">' for n in ['01-articular.jpg', '02-ulsebiden.jpg', '03-citrux.jpg', '04-prostata.jpg', '05-menopausia.jpg']) + '</div>'))
p_meta.append(pagina('<h1>Resumen de inversión</h1>' + ''.join(plata(d + ' al día', f'Campaña {l} · {n}') for l, n, d, *_ in META) +
                     '<div class="box"><b>Total: $18.400 al día.</b> Se encienden el día que ustedes digan y se apagan cuando quieran.</div>'))
p_meta.append(pagina('<h1>Para encender</h1>' + pasos([
    'Ustedes agregan el método de pago en Meta (lo hacen ustedes, por seguridad).',
    'Revisamos juntos los anuncios.',
    'Con su OK, se encienden.',
    'Cada semana vemos qué anuncio trae más pedidos y movemos la plata ahí.']) +
    '<div class="box gold" style="margin-top:18px">Cuando se conecte el WhatsApp 318 861 7668 a Meta, los mensajes llegan directo ahí.</div>'))
docs['2-Campanas-Facebook-e-Instagram'] = ('Facebook e Instagram', p_meta)

# ---------------- 3. GOOGLE ADS ----------------
docs['3-Campanas-Google'] = ('Campañas en Google', [
    portada('ENTREGA', 'Campañas en Google', 'Anuncios que aparecen cuando alguien ya está buscando lo que VitalMaster vende.'),
    pagina('<h1>Ya están listas</h1>' + lista([
        '<b>2 campañas</b> escritas y organizadas.',
        '<b>16 grupos</b> de anuncios, uno por molestia o sede.',
        'Cientos de búsquedas cubiertas.',
        'Palabras excluidas para no pagar clics que no compran ("gratis", "receta casera"…).']) +
        plata('$12.000 al día', 'Inversión diaria de las 2 campañas. Google cobra solo cuando hacen clic.')),
    pagina('<h1>¿Dónde aparecen?</h1><p class="big">Arriba de los resultados de Google, con la palabra <b>"Patrocinado"</b>, cuando alguien busca por ejemplo:</p>' +
           chips(['remedio natural para rodillas', 'jarabe para la gastritis', 'tienda naturista Pereira', 'tienda naturista cerca']) + img('ad0.png') +
           '<p style="margin-top:16px">Al tocar, la persona llega a la página del tratamiento con el botón de WhatsApp.</p>'),
    pagina('<span class="tag">CAMPAÑA A</span><h1>Catálogo</h1><p class="big"><b>Objetivo:</b> vender tratamientos a quien busca una molestia o un producto, en toda Colombia.</p>' +
           plata('$9.000 al día', 'Inversión diaria') + '<p><b>Grupos de anuncios:</b></p>' +
           chips(['Rodillas', 'Gastritis', 'Colon', 'Circulación', 'Próstata', 'Menopausia', 'Sueño', 'Riñones', 'Hígado', 'Marca', 'Productos'])),
    pagina('<span class="tag">CAMPAÑA A · CATÁLOGO</span><h2>Así se ven los anuncios</h2>' + img('ad0.png') + img('ad1.png') + img('ad4.png')),
    pagina('<span class="tag">CAMPAÑA B</span><h1>Sedes</h1><p class="big"><b>Objetivo:</b> que quien busca una tienda naturista cerca llegue a la sede.</p>' +
           plata('$3.000 al día', 'Inversión diaria') + '<p><b>Aparece a 15 km de cada sede:</b></p>' + chips(['Medellín · Laureles', 'Pereira', 'Manizales', 'Rionegro']) +
           img('ad11.png') + img('ad15.png')),
    pagina('<h1>Para encender</h1>' + pasos([
        'Ustedes agregan la tarjeta en Google Ads (cuenta 139-737-9729).',
        'Nos dan acceso como administradores.',
        'Subimos las 2 campañas y las revisamos juntos.',
        'Con su OK, se encienden.']) +
        '<div class="box gold" style="margin-top:18px">Cuando existan los videos, se suma YouTube con <b>$3.000 al día</b>.</div>'),
])

# ---------------- 4. CRM ----------------
docs['4-CRM-VitalMaster'] = ('CRM', [
    portada('ENTREGA', 'El CRM de VitalMaster', 'Desde aquí se lleva el control de cada cliente, cada chat y cada venta.'),
    pagina('<h1>Ya está funcionando</h1>' + lista([
        'Entrada: <b>catalogovitalmaster.com/crm</b>',
        '3 asesoras creadas en Medellín: Prospección, Ventas y Cierre.',
        'Horario, reparto y motivos configurados.',
        'Conectado al catálogo: ve quién visita y qué pregunta.',
        'Importa la base de clientes desde Excel.',
        'Se ve bien en computador y en celular.']) +
        '<div class="box gold">Hay un <b>video de 3 minutos</b> que muestra todo el recorrido: "Video CRM VitalMaster".</div>'),
    pagina('<h1>Mi día</h1><p>Lo primero que ve cada asesora: quién espera respuesta, las tareas y los seguimientos de hoy.</p>' + img('crm-midia.png')),
    pagina('<h1>Página web</h1><p>Las personas que preguntaron en el catálogo, armaron pedido, tocaron WhatsApp o <b>dejaron su número</b>. Primero los que dejaron número.</p>' + img('crm-web.png')),
    pagina('<h1>En vivo</h1><p>Quién está mirando el catálogo en este momento y qué le está preguntando al asesor del catálogo.</p>' + img('crm-vivo.png')),
    pagina('<h1>El asesor del catálogo, mejorado</h1>' + lista([
        'Responde las 24 horas en el catálogo.',
        'Recomienda el tratamiento aunque la persona escriba mal el nombre.',
        'Habla siempre de <b>apoyo natural</b>.',
        'Pide nombre y WhatsApp, y la persona <b>entra sola al CRM</b>.',
        'Si hay síntomas fuertes, recomienda ir al médico.']) + img('crm-asistente.png', 330)),
    pagina('<h1>Pegar chat</h1><p>Se copia la conversación de WhatsApp y se pega aquí. El CRM saca solo el nombre, la ciudad, el producto y el valor.</p>' + img('crm-pegar.png')),
    pagina('<h1>Ventas</h1><p>El tablero de pedidos. Cada tarjeta avanza: Consulta nueva → Cotizado → Confirmado → Pagado → <b>Entregado</b>. Al entregar, el CRM programa solo la recompra.</p>' + img('crm-ventas.png')),
    pagina('<h1>Reparto del equipo</h1><p>Cada etapa tiene su responsable: <b>Prospección</b> recibe, <b>Ventas</b> asesora y cotiza, <b>Cierre</b> confirma, cobra y entrega.</p>' + img('crm-reparto.png')),
    pagina('<h1>El día de una asesora</h1>' + pasos([
        'Abre <b>Mi día</b> y responde a quien espera.',
        'Atiende por WhatsApp como siempre.',
        'Pega el chat en <b>Pegar chat</b>.',
        'Mueve el pedido en <b>Ventas</b> hasta Entregado.',
        'Envía el enlace de reseñas de Google.']) +
        '<div class="box" style="margin-top:16px">Cada asesora con su propio usuario. Las contraseñas se entregan en persona.</div>'),
])

NOMBRES = {'1-Posicionamiento-y-Google': '1 Posicionamiento y Google', '2-Campanas-Facebook-e-Instagram': '2 Campañas Facebook e Instagram', '3-Campanas-Google': '3 Campañas Google', '4-CRM-VitalMaster': '4 CRM'}

if __name__ == '__main__':
    import json
    lista_html = []
    for nombre, (titulo, pags) in docs.items():
        lista_html.append([doc(nombre, titulo, pags), os.path.join(OUT, 'VitalMaster ' + NOMBRES[nombre] + '.pdf')])
    json.dump(lista_html, open(os.path.join(AQUI, 'lista.json'), 'w'))
    print('\n'.join(x[1] for x in lista_html))
