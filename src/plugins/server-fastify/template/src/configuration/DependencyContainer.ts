import { HealthService } from '@application/services/index.js';
import type { IHealthService } from '@domain/repository/index.js';
import { Container } from 'inversify';

export const DEPENDENCY_CONTAINER = new Container();

export const createDependencyContainer = (): void => {
    DEPENDENCY_CONTAINER.bind<IHealthService>(HealthService).toSelf().inSingletonScope();
};
