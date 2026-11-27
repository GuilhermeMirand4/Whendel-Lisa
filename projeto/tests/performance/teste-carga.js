import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 400,
  duration: '2m',
};

export default function () {
  const resposta = http.get('http://127.0.0.1:5500/projeto/src/index%20.html');

  check(resposta, {
    'O site respondeu corretamente': (r) => r.status === 200,
  });

  sleep(1);
}