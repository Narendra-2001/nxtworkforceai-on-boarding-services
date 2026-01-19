export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',

  // CORS Configuration
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
  },

  // Database Configuration
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    name: process.env.DB_NAME || 'nestjs_app',
    connectionName: process.env.DB_CONNECTION_NAME || 'default',
    logging: process.env.DB_LOGGING === 'true',
    logger: process.env.DB_LOGGER || 'advanced-console',
    maxQueryExecutionTime:
      parseInt(process.env.DB_MAX_QUERY_EXECUTION_TIME, 10) || 1000,
    connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT, 10) || 10,
    acquireTimeout: parseInt(process.env.DB_ACQUIRE_TIMEOUT, 10) || 60000,
    timeout: parseInt(process.env.DB_TIMEOUT, 10) || 60000,
    debug: false, // Disabled to reduce MySQL2 debug output
    ssl: {
      ca: process.env.DB_SSL_CA,
      cert: process.env.DB_SSL_CERT,
      key: process.env.DB_SSL_KEY,
    },
  },

  // JWT Configuration
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },

  // Redis Configuration
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT, 10) || 6379,
    password: process.env.REDIS_PASSWORD,
    db: parseInt(process.env.REDIS_DB, 10) || 0,
    keyPrefix: process.env.REDIS_KEY_PREFIX || 'nestjs-app:',
    retryDelayOnFailover:
      parseInt(process.env.REDIS_RETRY_DELAY_ON_FAILOVER, 10) || 100,
    maxRetriesPerRequest:
      parseInt(process.env.REDIS_MAX_RETRIES_PER_REQUEST, 10) || 3,
    lazyConnect: process.env.REDIS_LAZY_CONNECT !== 'false',
    keepAlive: parseInt(process.env.REDIS_KEEP_ALIVE, 10) || 30000,
    family: parseInt(process.env.REDIS_FAMILY, 10) || 4,
    connectTimeout: parseInt(process.env.REDIS_CONNECT_TIMEOUT, 10) || 10000,
    commandTimeout: parseInt(process.env.REDIS_COMMAND_TIMEOUT, 10) || 5000,
    retryDelayOnClusterDown:
      parseInt(process.env.REDIS_RETRY_DELAY_ON_CLUSTER_DOWN, 10) || 300,
    enableOfflineQueue: process.env.REDIS_ENABLE_OFFLINE_QUEUE !== 'false',
    maxMemoryPolicy: process.env.REDIS_MAX_MEMORY_POLICY || 'allkeys-lru',
    tls: {
      enabled: process.env.REDIS_TLS_ENABLED === 'true',
      servername: process.env.REDIS_TLS_SERVERNAME,
      rejectUnauthorized: process.env.REDIS_TLS_REJECT_UNAUTHORIZED !== 'false',
    },
    cluster: {
      enabled: process.env.REDIS_CLUSTER_ENABLED === 'true',
      nodes: process.env.REDIS_CLUSTER_NODES
        ? JSON.parse(process.env.REDIS_CLUSTER_NODES)
        : [],
    },
    sentinel: {
      enabled: process.env.REDIS_SENTINEL_ENABLED === 'true',
      masterName: process.env.REDIS_SENTINEL_MASTER_NAME || 'mymaster',
      sentinels: process.env.REDIS_SENTINEL_SENTINELS
        ? JSON.parse(process.env.REDIS_SENTINEL_SENTINELS)
        : [],
    },
  },

  // S3 Configuration
  s3: {
    endpoint: process.env.S3_ENDPOINT,
    region: process.env.S3_REGION || 'us-east-1',
    accessKeyId: process.env.S3_ACCESS_KEY_ID,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
    bucketName: process.env.S3_BUCKET_NAME,
    forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
    signatureVersion: process.env.S3_SIGNATURE_VERSION || 'v4',
    sslEnabled: process.env.S3_SSL_ENABLED !== 'false',
    maxRetries: parseInt(process.env.S3_MAX_RETRIES, 10) || 3,
    timeout: parseInt(process.env.S3_TIMEOUT, 10) || 30000,
    connectionTimeout: parseInt(process.env.S3_CONNECTION_TIMEOUT, 10) || 10000,
    enablePerformanceMetrics:
      process.env.S3_ENABLE_PERFORMANCE_METRICS === 'true',
    enableCaching: process.env.S3_ENABLE_CACHING === 'true',
    cacheConfig: {
      metadataTtl: parseInt(process.env.S3_CACHE_METADATA_TTL, 10) || 300000, // 5 minutes
      maxCacheSize: parseInt(process.env.S3_CACHE_MAX_SIZE, 10) || 1000,
    },
  },

  // External API Configuration
  externalApi: {
    url: process.env.EXTERNAL_API_URL,
    key: process.env.EXTERNAL_API_KEY,
  },

  // Master Service Configuration
  masterService: {
    url: process.env.MASTER_SERVICE_URL,
  },

  // Logging Configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: process.env.LOG_FORMAT || 'json',
    serviceName: process.env.LOG_SERVICE_NAME || 'nestjs-clean-template',
    enableConsole: process.env.LOG_ENABLE_CONSOLE !== 'false',
    enableFile: process.env.LOG_ENABLE_FILE !== 'false',
    filePath: process.env.LOG_FILE_PATH || './logs/app.log',
  },

  // Profiling Configuration
  profiling: {
    enabled: process.env.ENABLE_PROFILING === 'true',
    sampleRate: parseFloat(process.env.PROFILING_SAMPLE_RATE) || 0.1,
    outputDir: process.env.PROFILING_OUTPUT_DIR || './profiles',
  },

  // Development Tools Configuration
  devTools: {
    swagger: process.env.ENABLE_SWAGGER === 'true',
    healthCheck: process.env.ENABLE_HEALTH_CHECK === 'true',
    metrics: process.env.ENABLE_METRICS === 'true',
  },

  // Performance Monitoring Configuration
  performance: {
    enabled: process.env.ENABLE_PERFORMANCE_MONITORING === 'true',
    thresholdMs: parseInt(process.env.PERFORMANCE_THRESHOLD_MS, 10) || 1000,
  },

  // Security Configuration
  security: {
    rateLimiting: {
      enabled: process.env.ENABLE_RATE_LIMITING === 'true',
      max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 100,
      windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 900000,
    },
  },

  // APM Configuration
  apm: {
    enabled: process.env.ENABLE_APM === 'true',
    serviceName: process.env.APM_SERVICE_NAME || 'nestjs-app',
    serverUrl: process.env.APM_SERVER_URL,
  },

  // Production Specific Configuration
  production: {
    compression: process.env.ENABLE_COMPRESSION === 'true',
    securityHeaders: process.env.ENABLE_SECURITY_HEADERS === 'true',
    trustProxy: process.env.TRUST_PROXY === 'true',
  },

  // Helmet Security Configuration
  helmet: {
    enabled: process.env.ENABLE_HELMET === 'true',
    contentSecurityPolicy: {
      enabled: process.env.ENABLE_CSP === 'true',
    },
    hsts: {
      enabled: process.env.ENABLE_HSTS === 'true',
      maxAge: parseInt(process.env.HSTS_MAX_AGE, 10) || 31536000,
    },
  },

  // Cache Configuration
  cache: {
    enabled: process.env.ENABLE_CACHE === 'true',
    ttl: parseInt(process.env.CACHE_TTL, 10) || 3600,
  },

  // Query Optimization
  queryOptimization: {
    enabled: process.env.ENABLE_QUERY_OPTIMIZATION === 'true',
  },

  // UAT Specific Configuration
  uat: {
    testData: {
      enabled: process.env.ENABLE_TEST_DATA === 'true',
      cleanupInterval:
        parseInt(process.env.TEST_DATA_CLEANUP_INTERVAL, 10) || 3600000,
    },
  },
});

