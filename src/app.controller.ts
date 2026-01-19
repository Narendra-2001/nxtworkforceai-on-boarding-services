import { Controller, Get, Res, UseInterceptors, Request } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { register } from 'prom-client';
import {
  JwtInterceptor,
  RequireAuth,
  Public,
  RequireRoles,
} from '@inventech/security-rbac';
import { AppService } from './app.service';
import { Response } from 'express';

@ApiTags('App')
@Controller()
@UseInterceptors(JwtInterceptor) // Apply JWT interceptor to all routes
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Public() // Public endpoint - no authentication required
  @ApiOperation({ summary: 'Get welcome message' })
  @ApiResponse({
    status: 200,
    description: 'Welcome message returned successfully',
  })
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('metrics')
  @RequireAuth() // Requires valid JWT token
  @ApiOperation({ summary: 'Get metrics' })
  @ApiResponse({
    status: 200,
    description: 'Metrics returned successfully',
  })
  async getMetrics(@Res() res: Response): Promise<void> {
    res.setHeader('Content-Type', register.contentType);
    res.end(await register.metrics());
  }

  @Get('protected')
  @RequireAuth() // Requires valid JWT token
  @ApiOperation({ summary: 'Get protected data' })
  @ApiResponse({
    status: 200,
    description: 'Protected data returned successfully',
  })
  getProtectedData(@Request() req: any) {
    const securityContext = req.securityContext;
    return {
      message: 'This is protected data from On-Boarding Services',
      user: securityContext.user.email,
      roles: securityContext.user.roles,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('admin')
  @RequireRoles('admin') // Requires admin role
  @ApiOperation({ summary: 'Get admin data' })
  @ApiResponse({
    status: 200,
    description: 'Admin data returned successfully',
  })
  getAdminData(@Request() req: any) {
    const securityContext = req.securityContext;
    return {
      message: 'This is admin data from On-Boarding Services',
      user: securityContext.user.email,
      roles: securityContext.user.roles,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('user-info')
  @RequireAuth() // Requires authentication
  @ApiOperation({ summary: 'Get user information' })
  @ApiResponse({
    status: 200,
    description: 'User information returned successfully',
  })
  getUserInfo(@Request() req: any) {
    const securityContext = req.securityContext;
    return {
      user: {
        id: securityContext.user.id,
        username: securityContext.user.username,
        email: securityContext.user.email,
        firstName: securityContext.user.firstName,
        lastName: securityContext.user.lastName,
        name: securityContext.user.name,
        emailVerified: securityContext.user.emailVerified,
        roles: securityContext.user.roles,
      },
      session: {
        sessionId: securityContext.sessionId,
        authTime: securityContext.authTime,
        isAuthenticated: securityContext.isAuthenticated,
      },
      timestamp: new Date().toISOString(),
    };
  }
}

