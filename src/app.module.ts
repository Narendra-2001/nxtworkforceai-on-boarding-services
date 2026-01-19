import {
  LoggingModule,
  LogLevel,
  RedisModule,
  RedisUtil,
  getHttpModuleConfig,
} from '@inventech/common-service';
import { Module, Global, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NxtWorkforceS3Module } from '@inventech/document-store';
import { SecurityRbacModule } from '@inventech/security-rbac';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import configuration from './config/configuration';
import { getDatabaseConfig } from './config/database.config';
import { HttpModule } from '@nestjs/axios';
import { join } from 'path';
import { HealthModule } from './modules/health/health.module';
@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: (() => {
        const fs = require('fs');
        const dockerEnvironmentsDir = join(process.cwd(), 'environments');
        const localEnvironmentsDir = join(
          process.cwd(),
          'apps/on-boarding-services/environments',
        );

        const environmentsDir = fs.existsSync(dockerEnvironmentsDir)
          ? dockerEnvironmentsDir
          : localEnvironmentsDir;

        if (process.env['NODE_ENV'] === 'local') {
          return [join(environmentsDir, 'env.local')];
        } else if (process.env['NODE_ENV'] === 'development') {
          return [join(environmentsDir, 'env.dev')];
        } else if (process.env['NODE_ENV'] === 'production') {
          return [join(environmentsDir, 'env.prod')];
        } else if (process.env['NODE_ENV'] === 'uat') {
          return [join(environmentsDir, 'env.uat')];
        } else {
          return [join(environmentsDir, 'env.dev')];
        }
      })(),
      ignoreEnvFile: false,
      expandVariables: true,
    }),
    LoggingModule.forRoot({
      level: LogLevel.INFO,
      service: 'on-boarding-services',
      enableConsole: true,
      enableFile: true,
      filePath: './logs/app.log',
      enableJsonFormat: true,
      enableColors: true,
      enableTimestamp: true,
      enableStackTrace: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) =>
        getDatabaseConfig(configService),
      inject: [ConfigService],
    }),
    RedisModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        host: process.env.REDIS_HOST || 'redis',
        port: parseInt(configService.get('REDIS_PORT') || '6379'),
        password: configService.get('REDIS_PASSWORD'),
        db: parseInt(configService.get('REDIS_DB') || '0'),
        keyPrefix: 'on-boarding-services:',
      }),
      inject: [ConfigService],
    }),
    NxtWorkforceS3Module.forRoot({
      config: {
        endpoint: process.env.S3_ENDPOINT || 'http://localhost:9000',
        region: process.env.S3_REGION || 'us-east-1',
        accessKeyId: process.env.S3_ACCESS_KEY_ID || 'minioadmin',
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || 'minioadmin123',
        bucketName: process.env.S3_BUCKET_NAME || 'default-bucket',
        forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true' || true,
        connectionTimeout: parseInt(
          process.env.S3_CONNECTION_TIMEOUT || '10000',
        ),
        socketTimeout: parseInt(process.env.S3_SOCKET_TIMEOUT || '30000'),
        maxAttempts: parseInt(process.env.S3_MAX_ATTEMPTS || '3'),
        retryMode:
          (process.env.S3_RETRY_MODE as 'standard' | 'adaptive' | 'legacy') ||
          'standard',
      },
      isGlobal: true,
      enablePerformanceMetrics: true,
      enableCaching: true,
      cacheConfig: {
        metadataTtl: 300000,
        maxCacheSize: 1000,
      },
    }),
    SecurityRbacModule,
    HealthModule,
    HttpModule.register(getHttpModuleConfig()),
  ],
  controllers: [AppController],
  providers: [AppService, RedisUtil],
  exports: [RedisUtil],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    const logger = new Logger(AppModule.name);
    try {
      // Print all environment variables once configuration is loaded
      logger.log(
        `Loaded environment variables:\n${JSON.stringify(
          process.env,
          null,
          2,
        )}`,
      );
    } catch (error) {
      logger.error('Failed to print environment variables', error as Error);
    }
  }
}

