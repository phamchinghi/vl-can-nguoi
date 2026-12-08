import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { API_DESCRIPTION, API_PREFIX, API_TITLE, API_VERSION, DOCS_PATH } from './app.constants';
import { AppExceptionFilter } from './common/filters/app-exception.filter';

function setupSwagger(app: INestApplication): void {
  const options = new DocumentBuilder()
    .setTitle(API_TITLE)
    .setDescription(API_DESCRIPTION)
    .setVersion(API_VERSION)
    .addBearerAuth()
    .build();
  SwaggerModule.setup(DOCS_PATH, app, SwaggerModule.createDocument(app, options));
}

// Cấu hình chung cho app thật và app trong test.
export function configureApp(app: INestApplication): void {
  app.setGlobalPrefix(API_PREFIX);
  app.use(helmet());
  app.useGlobalFilters(new AppExceptionFilter());
}

export function configureDocs(app: INestApplication): void {
  setupSwagger(app);
}
