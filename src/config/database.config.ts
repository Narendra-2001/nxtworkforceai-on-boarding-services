import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const getDatabaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => {
  const nodeEnv = configService.get<string>('nodeEnv');
  const isProduction = nodeEnv === 'production';
  const isUAT = nodeEnv === 'uat';
  const isDevelopment = nodeEnv === 'development';

  return {
    type: 'mysql',
    host: configService.get<string>('database.host', 'localhost'),
    port: configService.get<number>('database.port', 3306),
    username: configService.get<string>('database.username'),
    password: configService.get<string>('database.password'),
    database: configService.get<string>('database.name'),
    entities: [__dirname + 'dist/**/*.entity.js'],
    autoLoadEntities: true,
    migrations: [__dirname + '/../migrations/*{.ts,.js}'],
    synchronize: !isProduction && !isUAT && !isDevelopment, // Only allow in development
    logging: configService.get<boolean>('database.logging', false),
    logger: configService.get<
      | 'advanced-console'
      | 'debug'
      | 'simple-console'
      | 'formatted-console'
      | 'file'
    >('database.logger', 'advanced-console'),
    maxQueryExecutionTime: configService.get<number>(
      'database.maxQueryExecutionTime',
      1000,
    ),
    /*cache: {
      type: 'redis',
      options: {
        host: configService.get<string>('redis.host'),
        port: configService.get<number>('redis.port'),
        password: configService.get<string>('redis.password'),
        db: configService.get<number>('redis.db', 0),
      },
      duration: configService.get<number>('cache.ttl', 30000),
    },*/
    cache: false,
    extra: {
      // Connection pool settings - only include valid MySQL2 options
      connectionLimit: configService.get<number>(
        'database.connectionLimit',
        10,
      ),
      // SSL configuration for production
      ssl: isProduction
        ? {
            rejectUnauthorized: false,
            ca: configService.get<string>('database.ssl.ca'),
            cert: configService.get<string>('database.ssl.cert'),
            key: configService.get<string>('database.ssl.key'),
          }
        : false,
      // Performance optimizations
      supportBigNumbers: true,
      bigNumberStrings: false,
      dateStrings: false,
      debug: configService.get<boolean>('database.debug', false), // Disabled to reduce MySQL2 debug output
      // Query optimization
      multipleStatements: false,
      flags: ['-FOUND_ROWS'],
    },
    // Migration configuration
    migrationsRun: isProduction || isUAT,
    migrationsTableName: 'typeorm_migrations',
    // Subscriber configuration
    subscribers: isProduction
      ? [__dirname + '/../subscribers/*{.ts,.js}']
      : undefined,
    // Entity metadata configuration
    entitySkipConstructor: true,
    // Connection naming
    name: configService.get<string>('database.connectionName', 'default'),
  };
};

