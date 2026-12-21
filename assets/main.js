import { NOTICES, TOOLS, DEVICES } from './projects.js';
import { renderNotices, renderTools } from './board.js';

document.getElementById('notices').innerHTML = renderNotices(NOTICES, DEVICES);
document.getElementById('tools').innerHTML = renderTools(TOOLS);
