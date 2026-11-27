import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:5500/Whendel-Lisa-main';
const PAGINA = `${BASE_URL}/projeto/src/index%20.html`;

export const options = {
  vus: 70,
  duration: '1m',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

export default function () {
  const pagina = http.get(PAGINA);
  const estilos = http.get(`${BASE_URL}/projeto/src/style.css`);
  const script = http.get(`${BASE_URL}/projeto/src/script.js`);
  const foto1 = http.get(`${BASE_URL}/projeto/images/foto1.jpg`);
  const foto2 = http.get(`${BASE_URL}/projeto/images/foto2.jpg`);

  check(pagina, {
    'HTML: pagina principal integrada': (r) =>
      r.status === 200 &&
      r.body.includes('<title>Steve Jobs') &&
      r.body.includes('id="btn-tema"') &&
      r.body.includes('id="lista"'),
  });

  check(estilos, {
    'CSS: estilos carregados': (r) =>
      r.status === 200 && r.body.includes('body.escuro'),
  });

  check(script, {
    'JavaScript: funcionalidades carregadas': (r) =>
      r.status === 200 &&
      r.body.includes('btnCuriosidades') &&
      r.body.includes('btnFoto') &&
      r.body.includes('btnCurtir'),
  });

  check(foto1, {
    'Imagem: foto1 disponivel': (r) =>
      r.status === 200 && r.headers['Content-Type']?.includes('image'),
  });

  check(foto2, {
    'Imagem: foto2 disponivel': (r) =>
      r.status === 200 && r.headers['Content-Type']?.includes('image'),
  });

  sleep(1);
}
