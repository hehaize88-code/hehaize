import legacy from './commerce/legacy-worker.mjs';
import { commerceWorker } from './commerce/bundle.mjs';
const originalFieldApp = commerceWorker(legacy);

import {withFieldNotes as attachEnglishArticles} from "./field-notes.mjs";
export default attachEnglishArticles(originalFieldApp);
