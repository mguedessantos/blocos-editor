/**
 * Blocos: editor dentro do iframe das lições. Licença GPL-3.0 (fork do TurboWarp/scratch-gui).
 * Fala com o site só por postMessage (src/lib/blocos-bridge.js).
 */

import './import-first';

window.__BLOCOS__ = true;

// a área de blocos encolhe para o editor caber na janela (sem as larguras mínimas do editor original)
const fitStyle = document.createElement('style');
fitStyle.textContent = '[class*="gui_editor-wrapper"]{flex-basis:0!important;flex-shrink:1!important;min-width:0!important}' +
    // letras maiores para crianças (os blocos já têm um bom tamanho; o resto do editor era 10-12px)
    '.scratchCategoryMenuItemLabel{font-size:0.72rem!important}' +
    '[class*="gui_tab_"]{font-size:1rem!important}' +
    '[class*="menu-bar_menu-bar-item"],[class*="menu-bar_menu-bar"] span{font-size:0.95rem!important}' +
    '[class*="sprite-info_sprite-info"],[class*="sprite-info_sprite-info"] input{font-size:0.95rem!important}' +
    '[class*="sprite-selector-item_sprite-name"]{font-size:0.7rem!important}' +
    '[class*="stage-selector_header-title"],[class*="stage-selector_label"],[class*="stage-selector_count"]{font-size:0.9rem!important}';
document.head.appendChild(fitStyle);

import React from 'react';
import {compose} from 'redux';
import AppStateHOC from '../lib/app-state-hoc.jsx';
import ErrorBoundaryHOC from '../lib/error-boundary-hoc.jsx';
import GUI from '../containers/gui.jsx';
import {setupBridge} from '../lib/blocos-bridge';
import render from './app-target';
import LazyScratchBlocks from '../lib/tw-lazy-scratch-blocks';

// vírgula decimal (teclado numérico brasileiro): nos campos de número vira ponto; nos de texto (diga) continua vírgula
document.addEventListener('keydown', e => {
    if (e.key !== ',' || !LazyScratchBlocks.isLoaded()) return;
    const owner = LazyScratchBlocks.get().WidgetDiv.owner_;
    if (!owner || !(owner instanceof LazyScratchBlocks.get().FieldNumber)) return;
    const el = e.target;
    if (!(el instanceof HTMLInputElement)) return;
    e.preventDefault();
    el.setRangeText('.', el.selectionStart, el.selectionEnd, 'end');
    el.dispatchEvent(new Event('input', {bubbles: true}));
}, true);

const BlocosEditor = props => (
    <GUI
        canSave={false}
        canEditTitle={false}
        canShare={false}
        canRemix={false}
        canChangeLanguage={false}
        canChangeTheme={false}
        enableCommunity={false}
        backpackVisible={false}
        basePath={process.env.ROOT}
        onVmInit={setupBridge}
        onClickAbout={() => window.open('/licencas', '_blank', 'noopener')}
        {...props}
    />
);

const Wrapped = compose(
    AppStateHOC,
    ErrorBoundaryHOC('Blocos Editor')
)(BlocosEditor);

render(
    <div style={{position: 'fixed', inset: 0}}>
        <Wrapped isScratchDesktop={false} />
    </div>
);
