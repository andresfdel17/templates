import { describe, it, expect } from 'vitest';
import { Result } from '@domain/response/index.js';

describe('Health', () => {
    it('should return ok response', () => {
        const response = Result.ok();

        expect(response.isError).toBe(false);
        expect(response.data).toBeNull();
        expect(response.timestamp).toBeInstanceOf(Date);
    });

    it('should return ok response with data', () => {
        const response = Result.ok({ status: 'healthy' });

        expect(response.isError).toBe(false);
        expect(response.data).toEqual({ status: 'healthy' });
    });
});
