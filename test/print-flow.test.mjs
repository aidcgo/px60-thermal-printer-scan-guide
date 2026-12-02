import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scanToText, transition } from '../examples/print-flow.mjs';
test('preserves leading zeroes and long codes',()=>assert.equal(scanToText('000012345678901234'),'000012345678901234'));
test('rejects numeric coercion',()=>assert.throws(()=>scanToText(123)));
test('an uncertain receipt cannot be automatically dispatched again',()=>{
  const uncertain=transition('pending','interrupted');
  assert.equal(uncertain,'unknown');
  assert.throws(()=>transition(uncertain,'dispatch'));
  assert.equal(transition(uncertain,'operator_authorizes_reprint'),'ready');
});
test('printed jobs cannot dispatch again',()=>assert.throws(()=>transition('printed','dispatch')));
