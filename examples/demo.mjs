import { scanToText, transition } from './print-flow.mjs';
const code = scanToText('000012345678901234');
let state = 'draft';
for (const event of ['validated','dispatch','interrupted','operator_confirms_printed']) {
  state = transition(state,event); console.log({ syntheticCode:code,event,state });
}
