const path = require('path');
const webpack = require('webpack');
const nodeExternals = require('webpack-node-externals');

module.exports = {
  mode: 'production',
  target: 'node',
  entry: './src/main.ts',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.js',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.js'],
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@/config': path.resolve(__dirname, 'src/config'),
      '@/modules': path.resolve(__dirname, 'src/modules'),
      '@/common': path.resolve(__dirname, 'src/common'),
      '@inventech/shared-types': path.resolve(
        __dirname,
        '../../libs/shared-types/src',
      ),
      '@inventech/security-rbac': path.resolve(
        __dirname,
        '../../libs/security-rbac/src',
      ),
      '@inventech/common-service': path.resolve(
        __dirname,
        '../../libs/common-service/src',
      ),
      '@inventech/document-store': path.resolve(
        __dirname,
        '../../libs/document-store/src',
      ),
    },
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: {
          loader: 'ts-loader',
          options: {
            configFile: path.resolve(__dirname, 'tsconfig.app.json'),
            transpileOnly: false,
            compilerOptions: {
              experimentalDecorators: true,
              emitDecoratorMetadata: true,
              target: 'es2021',
              module: 'commonjs',
              moduleResolution: 'node',
              esModuleInterop: true,
              allowSyntheticDefaultImports: true,
              strict: false,
              skipLibCheck: true,
              forceConsistentCasingInFileNames: true,
              declaration: false,
              sourceMap: false,
            },
          },
        },
        exclude: /node_modules/,
      },
    ],
  },
  externals: [
    nodeExternals({
      allowlist: [/^@inventech/],
    }),
    // Ignore optional microservice dependencies
    '@nestjs/websockets/socket-module',
    '@nestjs/microservices',
    '@nestjs/microservices/microservices-module',
    '@grpc/grpc-js',
    '@grpc/proto-loader',
    'kafkajs',
    'mqtt',
    'nats',
    'amqplib',
    'amqp-connection-manager',
    // Ignore optional class-transformer dependencies
    'class-transformer/storage',
  ],
  plugins: [
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(
        process.env.NODE_ENV || 'production',
      ),
    }),
    // Ignore optional dependencies
    new webpack.IgnorePlugin({
      resourceRegExp: /^@nestjs\/websockets\/socket-module$/,
    }),
    new webpack.IgnorePlugin({
      resourceRegExp: /^@grpc\/grpc-js$/,
    }),
    new webpack.IgnorePlugin({
      resourceRegExp: /^@grpc\/proto-loader$/,
    }),
    new webpack.IgnorePlugin({
      resourceRegExp: /^kafkajs$/,
    }),
    new webpack.IgnorePlugin({
      resourceRegExp: /^mqtt$/,
    }),
    new webpack.IgnorePlugin({
      resourceRegExp: /^nats$/,
    }),
    new webpack.IgnorePlugin({
      resourceRegExp: /^amqplib$/,
    }),
    new webpack.IgnorePlugin({
      resourceRegExp: /^amqp-connection-manager$/,
    }),
    new webpack.IgnorePlugin({
      resourceRegExp: /^@nestjs\/microservices$/,
    }),
    new webpack.IgnorePlugin({
      resourceRegExp: /^class-transformer\/storage$/,
    }),
  ],
  optimization: {
    minimize: false,
  },
  devtool: 'source-map',
};

