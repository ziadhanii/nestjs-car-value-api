import { VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { I18nValidationExceptionFilter, I18nValidationPipe } from 'nestjs-i18n';
import { AppModule } from './app.module';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const cookieSession = require('cookie-session');

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(
    cookieSession({
      keys: ['asdfasfd'],
    }),
  );

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.useGlobalPipes(
    new I18nValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  app.useGlobalFilters(
    new I18nValidationExceptionFilter({
      responseBodyFormatter: (_, exc, errors) => ({
        statusCode: exc.getStatus(),
        error: 'Validation Error',
        errors,
      }),
      errorFormatter: (errors) =>
        errors.map((error) => ({
          field: error.property,
          messages: Object.values(error.constraints ?? {}),
        })),
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('My Car Value API')
    .setDescription(
      'Enterprise NestJS REST API for My Car Value app.\n\n' +
        '### API Versions:\n' +
        '- **V1 (`/v1/*`)**: Cookie-Session based authentication & user management.\n' +
        '- **V2 (`/v2/*`)**: JWT Bearer Token based authentication with bcrypt password hashing.\n\n' +
        '### Internationalization (i18n):\n' +
        'Pass `Accept-Language` header (`en`, `ar`, `de`, `es`, `fr`, `it`) to receive localized error descriptions.',
    )
    .setVersion('2.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT Authorization',
        description: 'Enter JWT Access Token for V2 protected routes',
        in: 'header',
      },
      'bearer-auth',
    )
    .addGlobalParameters({
      name: 'Accept-Language',
      in: 'header',
      required: false,
      description: 'Request locale language code',
      schema: {
        type: 'string',
        default: 'en',
        enum: ['en', 'ar', 'de', 'fr', 'it', 'es'],
      },
    })
    .addTag('Auth V1', 'Cookie session authentication endpoints (V1)')
    .addTag('Auth V2', 'JWT & bcrypt authentication endpoints (V2)')
    .addTag('Users', 'User management endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('swagger', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
    },
  });

  await app.listen(process.env.PORT ?? 3000);

  console.log(
    `Application is running on: http://localhost:${process.env.PORT ?? 3000}`,
  );
  console.log(
    `Swagger documentation available at: http://localhost:${process.env.PORT ?? 3000}/swagger`,
  );
}

bootstrap();
