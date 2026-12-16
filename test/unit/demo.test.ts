import { expect, it } from 'vitest';
import { reducer, initialState, type Entry } from '../../src/ui/state';

const batch = (id: string, sample: boolean) => ({
  type: 'add' as const, sample, entries: [{id, state:'queued'} as Entry],
});
it('a personal statement replaces the demo, including decisions and moved items', () => {
  const demo = reducer(initialState, batch('fiction', true));
  const result = reducer({...demo, decisions:{ gym:'cancel' }, movedToSubscriptions:{ bill:true }, analysisKey:'fiction'}, batch('real',false));
  expect(result.entries.map(e=>e.id)).toEqual(['real']);
  expect(result.decisions).toEqual({});
  expect(result.movedToSubscriptions).toEqual({});
  expect(result.analysisKey).toBe('');
  expect(result.sample).toBe(false);
});
it('a late demo import cannot overwrite personal data and two real files still merge', () => {
  const real = reducer(initialState,batch('real',false));
  expect(reducer(real,batch('demo',true))).toEqual(real);
  expect(reducer(real,batch('other',false)).entries.map(e=>e.id)).toEqual(['real','other']);
});
