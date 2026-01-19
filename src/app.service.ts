import { Injectable } from '@nestjs/common';
import {
  DocumentUploaderService,
  BufferedFile,
  DocumentMetadata,
} from '@inventech/document-store';

@Injectable()
export class AppService {
  constructor(
    private readonly documentUploaderService: DocumentUploaderService,
  ) {}

  getHello(): string {
    return 'Hello World! Welcome to On-Boarding Services! S3 Service is globally available.';
  }

  // Example S3 methods - you can use these throughout your app
  async uploadFile(
    file: BufferedFile,
    fileDetails: DocumentMetadata,
    bucketName?: string,
  ) {
    return this.documentUploaderService.uploadFile(file, fileDetails);
  }

  async downloadFile(objectName: string, bucketName?: string) {
    return this.documentUploaderService.downloadFile(objectName);
  }

  async deleteFile(objectName: string, bucketName?: string) {
    return this.documentUploaderService.deleteFile(objectName);
  }

  async getFileMetadata(objectName: string, bucketName?: string) {
    return this.documentUploaderService.getMetaData(objectName);
  }

  async fileExists(objectName: string, bucketName?: string) {
    return this.documentUploaderService.fileExists(objectName);
  }

  // async createBucket(bucketName: string) {
  //   return this.documentUploaderService.createBucket(bucketName);
  // }

  async getPerformanceMetrics() {
    return this.documentUploaderService.getPerformanceMetrics();
  }
}

