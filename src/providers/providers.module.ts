import { Module } from '@nestjs/common';
import { MockProviderService } from './mock-provider/mock-provider.service';

@Module({
  providers: [MockProviderService]
})
export class ProvidersModule {}
