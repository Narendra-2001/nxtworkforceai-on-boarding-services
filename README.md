# On-Boarding Services

A clean, production-ready NestJS service for handling on-boarding processes in NxtWorkforce AI applications.

## 🚀 Features

- **NestJS Framework** - Modern, scalable Node.js framework
- **TypeScript** - Full TypeScript support with strict configuration
- **Prettier** - Code formatting with consistent style
- **ESLint** - Code linting with TypeScript support
- **Swagger/OpenAPI** - Automatic API documentation
- **Docker Support** - Multi-stage Dockerfile and docker-compose
- **Health Checks** - Built-in health monitoring endpoints
- **Environment Configuration** - Flexible environment management
- **Path Aliases** - Clean import paths with TypeScript aliases
- **Validation** - Global validation pipes with class-validator
- **CORS** - Configurable CORS settings

## 📁 Project Structure

```
src/
├── common/           # Shared utilities and common code
├── config/           # Configuration files
├── modules/          # Feature modules
│   └── health/       # Health check module
├── app.controller.ts # Main application controller
├── app.module.ts     # Root application module
├── app.service.ts    # Main application service
└── main.ts          # Application entry point
```

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd nxtworkforceai-nx
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cd apps/on-boarding-services
   cp env.example environments/env.local
   # Edit environments/env.local with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run start:dev
   ```

## 📜 Available Scripts

- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with hot reload
- `npm run start:debug` - Start in debug mode
- `npm run start:prod` - Start in production mode
- `npm run build` - Build the application
- `npm run format` - Format code with Prettier
- `npm run lint` - Lint code with ESLint
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:cov` - Run tests with coverage
- `npm run test:e2e` - Run end-to-end tests

## 🐳 Docker Support

### Build and run with Docker

```bash
# Build the Docker image
docker build -t on-boarding-services .

# Run the container
docker run -p 3100:3100 on-boarding-services
```

### Using Docker Compose

```bash
# Start all services
docker-compose up

# Start in detached mode
docker-compose up -d

# Stop services
docker-compose down
```

## 🌐 API Documentation

Once the application is running, you can access:

- **Swagger UI**: http://localhost:3100/api/docs
- **Health Check**: http://localhost:3100/health
- **Readiness Check**: http://localhost:3100/health/ready
- **Liveness Check**: http://localhost:3100/health/live

## 🔧 Configuration

### Environment Variables

Create environment files in the `environments/` directory:
- `env.local` - Local development
- `env.dev` - Development environment
- `env.uat` - UAT environment
- `env.prod` - Production environment

See `env.example` for all available configuration variables.

### TypeScript Path Aliases

The project includes path aliases for cleaner imports:

```typescript
// Instead of: import { Something } from '../../../common/something'
import { Something } from '@/common/something';

// Instead of: import { Module } from '../../modules/user/user.module'
import { UserModule } from '@/modules/user/user.module';
```

## 🧪 Testing

The project includes Jest configuration for unit and e2e testing:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov

# Run e2e tests
npm run test:e2e
```

## 📝 Code Quality

### Prettier Configuration

The project uses Prettier for consistent code formatting:

```bash
# Format all files
npm run format
```

### ESLint Configuration

ESLint is configured with TypeScript support and Prettier integration:

```bash
# Lint and fix code
npm run lint
```

## 🚀 Deployment

### Production Build

```bash
# Build for production
npm run build:prod

# Start production server
npm run start:prod
```

### Docker Production

```bash
# Build production image
docker build -t on-boarding-services:prod .

# Run production container
docker run -p 3100:3100 on-boarding-services:prod
```

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Prettier Documentation](https://prettier.io/docs/en/)
- [ESLint Documentation](https://eslint.org/docs/)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [NestJS Team](https://nestjs.com/) for the amazing framework
- [TypeScript Team](https://www.typescriptlang.org/) for the language
- All contributors and the open-source community

