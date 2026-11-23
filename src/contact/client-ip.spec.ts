import { Request } from 'express';
import { clientIp } from './client-ip.js';

const req = (headers: Record<string, string | string[]>, ip?: string) =>
  ({ headers, ip }) as unknown as Request;

describe('clientIp', () => {
  it('prefiere cf-connecting-ip', () => {
    expect(clientIp(req({ 'cf-connecting-ip': '2802::1', 'x-forwarded-for': '1.1.1.1, 172.69.90.193' }))).toBe('2802::1');
  });
  it('toma solo el primer valor de x-forwarded-for', () => {
    expect(clientIp(req({ 'x-forwarded-for': '2802::1, 172.69.90.193' }))).toBe('2802::1');
  });
  it('cae a req.ip y después a unknown', () => {
    expect(clientIp(req({}, '10.0.0.5'))).toBe('10.0.0.5');
    expect(clientIp(req({}))).toBe('unknown');
  });
});
