# Nozomi Landing Page

Landing page one-page para validar y captar personas interesadas en las primeras experiencias piloto de Nozomi.

## Contenido

- `index.html`: estructura completa de la landing.
- `styles.css`: estilos responsive, modales legales y diseño visual.
- `script.js`: menú móvil, formularios, validación, apertura de correo y modales legales.

## Cómo verlo en local

Puedes abrir `index.html` directamente en el navegador.

También puedes servir la carpeta con:

```bash
python3 -m http.server 8080
```

Y abrir:

```txt
http://localhost:8080
```

## Formularios y CTA

Los CTA y los formularios están preparados para contactar con:

```txt
elena.albizu@gmail.com
```

Los formularios validan los campos obligatorios y generan un correo con los datos introducidos. No hay conexión a base de datos todavía.

## Publicación en GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube estos archivos a la raíz del repositorio.
3. En GitHub, ve a `Settings > Pages`.
4. Selecciona la rama `main` y la carpeta `/root`.
5. Guarda los cambios y espera a que GitHub publique la URL.

## Notas antes de publicar

- Completar titular, domicilio y NIF/CIF en `Política de privacidad` y `Aviso legal` si aplica.
- Revisar licencias y adecuación final de imágenes antes de una publicación comercial definitiva.
- Cuando haya backend o CRM, sustituir el envío por correo en `script.js` por la integración elegida.
