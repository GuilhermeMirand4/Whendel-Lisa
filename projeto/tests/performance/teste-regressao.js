import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:5500/Whendel-Lisa-main';
const PAGINA = `${BASE_URL}/projeto/src/index%20.html`;

export const options = {
  vus: 50,
  duration: '1m',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

export default function () {
  const pagina = http.get(PAGINA);

  check(pagina, {
    'Regressao: status HTTP 200': (r) => r.status === 200,
    'Regressao: titulo da biografia preservado': (r) =>
      r.body.includes('Steve Jobs'),
    'Regressao: menus principais preservados': (r) =>
      r.body.includes('data-destino="sobre"') &&
      r.body.includes('data-destino="curiosidades"') &&
      r.body.includes('data-destino="frases"') &&
      r.body.includes('data-destino="interaja"'),
    'Regressao: funcionalidades existentes preservadas': (r) =>
      r.body.includes('id="btn-tema"') &&
      r.body.includes('id="btn-curiosidades"') &&
      r.body.includes('id="btn-foto"') &&
      r.body.includes('id="btn-curtir"') &&
      r.body.includes('id="btn-frase"') &&
      r.body.includes('id="btn-topo"'),
  });

  sleep(1);
}
