import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/sections.css';
import './styles/carta.css';

import { topStrip } from './components/topStrip';
import { header } from './components/header';
import { hero } from './components/hero';
import { marquee } from './components/marquee';
import { destacadosSection } from './components/destacados';
import { carta } from './components/carta';
import { promo, shows } from './components/shows';
import { cumpleanios } from './components/cumpleanios';
import { momentos } from './components/momentos';
import { visitanos } from './components/visitanos';
import { footer } from './components/footer';
import { whatsappFab } from './components/whatsappFab';

const app = document.getElementById('app');
if (!app) throw new Error('Missing #app');

const main = document.createElement('main');
main.append(hero(), marquee(), destacadosSection(), carta(), promo(), shows(), cumpleanios(), momentos(), visitanos());

app.replaceChildren(topStrip(), header(), main, footer(), whatsappFab());
