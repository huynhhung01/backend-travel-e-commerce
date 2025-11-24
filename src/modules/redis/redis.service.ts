import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { createClient, RedisClientType } from 'redis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private client: RedisClientType;

  async onModuleInit() {
    this.client = createClient({
      // url: process.env.REDIS_URL || 'redis://localhost:6379',
      // url: process.env.REDIS_URL || 'redis://default:mcqHhyLT3kaK33crI19ulG7QSxnb2lxh@redis-15141.crce194.ap-seast-1-1.ec2.cloud.redislabs.com:15141',
      url: process.env.REDIS_URL || 'redis://default:mcqHhyLT3kaK33crI19ulG7QSxnb2lxh@redis-15141.crce194.ap-seast-1-1.ec2.redns.redis-cloud.com:15141',

    });
    await this.client.connect();
  }

  async onModuleDestroy() {
    await this.client.quit();
  }

  async set(key: string, value: string, ttlSeconds?: number) {
    if (ttlSeconds) {
      await this.client.set(key, value, { EX: ttlSeconds });
    } else {
      await this.client.set(key, value);
    }
  }

  async get(key: string): Promise<string | null> {
    return this.client.get(key);
  }

  async del(key: string) {
    await this.client.del(key);
  }
}
