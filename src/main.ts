import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Payment Gateway API')
    .setDescription(
      'Simulated payment gateway. Auth: Bearer JWT in the Authorization header. ' +
        'Payment statuses: pending, successful, failed, cancelled.',
    )
    .setVersion('1.0.0')
    .addServer('http://localhost:8080')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'bearerAuth',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  // Keeps the URL from the task working
  app.getHttpAdapter().get('/swagger-ui.html', (_req, res) => res.redirect('/docs'));

  await app.listen(process.env.PORT ?? 8080);
}
bootstrap();