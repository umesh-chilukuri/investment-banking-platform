
import { describe, it, expect } from 'vitest';
import { DEAL_STAGES } from './dealStages';

describe('dealStages constants', () => {
    it('should have correct stages defined', () => {
        expect(DEAL_STAGES).toEqual([
            "PROSPECT",
            "UNDER_EVALUATION",
            "TERM_SHEET_SUBMITTED",
            "CLOSED",
            "LOST",
        ]);
    });
});
