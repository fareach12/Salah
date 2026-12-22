import { emit } from './bus.js';
import { translate } from './i18n.js';
export const refresh = () => {
  emit('render');
  translate();
};
