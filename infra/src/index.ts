import { initLoginForm } from './form';
import { startBackgroundSnow } from './snow';
import { createLoginStorage } from './storage';

const storage = createLoginStorage({ local: localStorage, session: sessionStorage });

initLoginForm(document, { storage });

const snow = document.getElementById('snow');
if (snow) startBackgroundSnow(snow);
