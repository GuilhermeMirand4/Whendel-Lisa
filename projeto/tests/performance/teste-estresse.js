import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 50 },
    { duration: '30s', target: 100 },
    { duration: '30s', target: 150 },
    { duration: '30s', target: 200 },
    { duration: '30s', target: 300 },
    { duration: '30s', target: 0 },
  ],
};

export default function () {
  const resposta = http.get(
    'http://127.0.0.1:5500/projeto/src/index%20.html'
  );

  check(resposta, {
    'O site respondeu corretamente': (r) => r.status === 200,
  });

  sleep(1);
}