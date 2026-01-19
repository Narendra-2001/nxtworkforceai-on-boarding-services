import { LoggerService } from '@inventech/common-service';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { collectDefaultMetrics, register } from 'prom-client';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Get logger from DI container
  const logger = app.get(LoggerService);

  // Log environment information for debugging
  logger.info('Environment configuration loaded', {
    context: 'Bootstrap',
    nodeEnv: process.env.NODE_ENV,
    port: process.env.PORT,
    dbHost: process.env.DB_HOST,
    redisHost: process.env.REDIS_HOST,
    s3Endpoint: process.env.S3_ENDPOINT,
  });

  // Global validation pipe
  logger.info('Setting up global validation pipe', {
    context: 'Bootstrap',
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // api global prefix
  logger.info('Setting global API prefix to /api/v1', {
    context: 'Bootstrap',
  });
  // Global prefix for all routes
  const globalPrefix = process.env.API_PREFIX || 'on-boarding-services/api/v1';
  app.setGlobalPrefix(globalPrefix);

  // CORS configuration
  const corsOrigin = process.env.CORS_ORIGIN || '*';
  const allowedOrigins =
    corsOrigin === '*'
      ? '*'
      : corsOrigin.split(',').map(origin => origin.trim());

  logger.info(`Enabling CORS with origin: ${JSON.stringify(allowedOrigins)}`, {
    context: 'Bootstrap',
  });
  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  });

  // Swagger documentation
  const enableSwagger = process.env.ENABLE_SWAGGER === 'true';
  if (enableSwagger) {
    logger.info('Setting up Swagger documentation', {
      context: 'Bootstrap',
    });
    const config = new DocumentBuilder()
      .setTitle('On-Boarding Services API')
      .setDescription('On-Boarding Services API for NxtWorkforce AI applications')
      .setVersion('1.0')
      .addBearerAuth()
      .build();

    try {
      const document = SwaggerModule.createDocument(app as any, config);
      SwaggerModule.setup('api/docs', app as any, document);
      logger.info('Swagger documentation available at /api/docs', {
        context: 'Bootstrap',
      });
    } catch (error) {
      logger.error('Failed to setup Swagger documentation', {
        context: 'Bootstrap',
        error: error.message,
      });
    }
  } else {
    logger.info('Swagger documentation is disabled', {
      context: 'Bootstrap',
    });
  }

  // prometheus client configuration
  collectDefaultMetrics({ register });

  const port = process.env.PORT || 3000;
  await app.listen(port);

  logger.info(`🚀 Application is running on: http://localhost:${port}`, {
    context: 'Bootstrap',
  });
  if (enableSwagger) {
    logger.info(`📚 Swagger documentation: http://localhost:${port}/api/docs`, {
      context: 'Bootstrap',
    });
  }
}

bootstrap();

