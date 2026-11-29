import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:5500';
const PAGINA = `${BASE_URL}/projeto/src/index.html`;

export const options = {
  vus: 100,
  duration: '2m',
};

export default function () {
  const resposta = http.get(PAGINA);

  check(resposta, {
    'O site respondeu corretamente': (r) => r.status === 200,
  });

  sleep(1);
}