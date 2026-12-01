import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

import { PrismaClient } from '../../generated/prisma/client.js';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(configService: ConfigService) {
    const adapter = new PrismaBetterSqlite3({
      url: configService.getOrThrow<string>('DATABASE_URL'),
    });

    super({ adapter });
  }

  /**
   * NestJS 模块初始化时连接数据库
   */
  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  /**
   * NestJS 应用关闭时释放数据库连接
   */
  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
