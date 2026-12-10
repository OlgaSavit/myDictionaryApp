import { applyStatusChange } from './applyStatusChange';

describe('applyStatusChange', () => {
  describe('learn stage', () => {
    it('returns unchanged status regardless of result', () => {
      expect(applyStatusChange('learn', true, 'new')).toBe('new');
      expect(applyStatusChange('learn', false, 'translate')).toBe('translate');
      expect(applyStatusChange('learn', true, 'done')).toBe('done');
    });
  });

  describe('translate stage — correct', () => {
    it("promotes 'new' to 'translate'", () => {
      expect(applyStatusChange('translate', true, 'new')).toBe('translate');
    });

    it("keeps 'translate' unchanged — idempotent", () => {
      expect(applyStatusChange('translate', true, 'translate')).toBe('translate');
    });

    it("keeps 'write' unchanged", () => {
      expect(applyStatusChange('translate', true, 'write')).toBe('write');
    });

    it("keeps 'done' unchanged", () => {
      expect(applyStatusChange('translate', true, 'done')).toBe('done');
    });
  });

  describe('translate stage — wrong', () => {
    it("demotes any status to 'new'", () => {
      expect(applyStatusChange('translate', false, 'new')).toBe('new');
      expect(applyStatusChange('translate', false, 'translate')).toBe('new');
      expect(applyStatusChange('translate', false, 'write')).toBe('new');
      expect(applyStatusChange('translate', false, 'done')).toBe('new');
    });
  });

  describe('write stage — correct', () => {
    it("promotes to 'write' from any status", () => {
      expect(applyStatusChange('write', true, 'new')).toBe('write');
      expect(applyStatusChange('write', true, 'translate')).toBe('write');
      expect(applyStatusChange('write', true, 'done')).toBe('write');
    });

    it("keeps 'write' unchanged — idempotent", () => {
      expect(applyStatusChange('write', true, 'write')).toBe('write');
    });
  });

  describe('write stage — wrong', () => {
    it("demotes any status to 'new'", () => {
      expect(applyStatusChange('write', false, 'new')).toBe('new');
      expect(applyStatusChange('write', false, 'translate')).toBe('new');
      expect(applyStatusChange('write', false, 'write')).toBe('new');
      expect(applyStatusChange('write', false, 'done')).toBe('new');
    });
  });
});
