# `@nodecfdi/rfc`

[![Source Code][badge-source]][source]
[![Npm Node Version Support][badge-node-version]][node-version]
[![Discord][badge-discord]][discord]
[![Latest Version][badge-release]][release]
[![Software License][badge-license]][license]
[![Build Status][badge-build]][build]
[![Reliability][badge-reliability]][reliability]
[![Maintainability][badge-maintainability]][maintainability]
[![Code Coverage][badge-coverage]][coverage]
[![Violations][badge-violations]][violations]
[![Total Downloads][badge-downloads]][downloads]

:us: The documentation of this project is in spanish as this is the natural language for intended audience.

:mexico: La documentación del proyecto está en español porque ese es el lenguaje principal de los usuarios.

## Acerca de `@nodecfdi/rfc`

En México, toda persona física o moral para realizar cualquier actividad económica requiere de un registro
ante la Secretaría de Hacienda y Crédito Público (SHCP) llamado Registro Federal de Contribuyentes (RFC).

Esta librería permite trabajar con esta clave desde el aplicativo de Node o Browser.

Librería inspirada por la versión para php <https://github.com/phpcfdi/rfc>

## Inicio rápido

Instala el paquete junto con su dependencia `luxon`:

```bash
# pnpm
pnpm add @nodecfdi/rfc luxon

# npm
npm install @nodecfdi/rfc luxon

# yarn
yarn add @nodecfdi/rfc luxon

# bun
bun add @nodecfdi/rfc luxon
```

Ejemplo básico de uso:

```ts
import { Rfc } from '@nodecfdi/rfc';

const rfc = Rfc.parse('COSC8001137NA');

console.log(rfc.getRfc()); // 'COSC8001137NA'
console.log(rfc.isFisica()); // true
console.log(Rfc.isValid('DIM8701081LA')); // true
```

## Documentación

La documentación está disponible en el sitio web [NodeCfdi](https://nodecfdi.com/packages/rfc/getting-started/)

## Soporte

Puedes obtener soporte abriendo un ticket en Github.

## Compatibilidad

Esta librería se mantendrá compatible con al menos la versión con
[soporte activo de Node](https://nodejs.org/es/about/releases/) más reciente.

También utilizamos [Versionado Semántico 2.0.0](https://semver.org/lang/es/) por lo que puedes usar esta librería sin temor a romper tu aplicación.

## Contribuciones

Las contribuciones con bienvenidas. Por favor lee [CONTRIBUTING][] para más detalles y recuerda revisar el archivo [CHANGELOG][].

## Copyright and License

The `@nodecfdi/rfc` library is copyright © [NodeCfdi](https://github.com/nodecfdi) and licensed for use under the MIT License (MIT). Please see [LICENSE][] for more information.

[contributing]: https://github.com/nodecfdi/.github/blob/main/docs/CONTRIBUTING.md
[changelog]: https://github.com/nodecfdi/rfc/blob/main/CHANGELOG.md
[source]: https://github.com/nodecfdi/rfc
[node-version]: https://www.npmjs.com/package/@nodecfdi/rfc
[discord]: https://discord.gg/AsqX8fkW2k
[release]: https://www.npmjs.com/package/@nodecfdi/rfc
[license]: https://github.com/nodecfdi/rfc/blob/main/LICENSE
[build]: https://github.com/nodecfdi/rfc/actions/workflows/build.yml?query=branch:main
[reliability]: https://sonarcloud.io/component_measures?id=nodecfdi_rfc&metric=Reliability
[maintainability]: https://sonarcloud.io/component_measures?id=nodecfdi_rfc&metric=Maintainability
[coverage]: https://sonarcloud.io/component_measures?id=nodecfdi_rfc&metric=Coverage
[violations]: https://sonarcloud.io/project/issues?id=nodecfdi_rfc&resolved=false
[downloads]: https://www.npmjs.com/package/@nodecfdi/rfc
[badge-source]: https://img.shields.io/badge/source-nodecfdi/rfc-blue.svg?logo=github
[badge-node-version]: https://img.shields.io/node/v/@nodecfdi/rfc.svg?logo=nodedotjs
[badge-discord]: https://img.shields.io/discord/459860554090283019?logo=discord
[badge-release]: https://img.shields.io/npm/v/@nodecfdi/rfc.svg?logo=npm
[badge-license]: https://img.shields.io/github/license/nodecfdi/rfc.svg?logo=open-source-initiative
[badge-build]: https://img.shields.io/github/actions/workflow/status/nodecfdi/rfc/build.yml?branch=main&logo=github-actions
[badge-reliability]: https://sonarcloud.io/api/project_badges/measure?project=nodecfdi_rfc&metric=reliability_rating
[badge-maintainability]: https://sonarcloud.io/api/project_badges/measure?project=nodecfdi_rfc&metric=sqale_rating
[badge-coverage]: https://img.shields.io/sonar/coverage/nodecfdi_rfc/main?logo=sonarcloud&server=https%3A%2F%2Fsonarcloud.io
[badge-violations]: https://img.shields.io/sonar/violations/nodecfdi_rfc/main?format=long&logo=sonarcloud&server=https%3A%2F%2Fsonarcloud.io
[badge-downloads]: https://img.shields.io/npm/dm/@nodecfdi/rfc.svg?logo=npm
