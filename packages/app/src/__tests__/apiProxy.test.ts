import type { NextApiRequest, NextApiResponse } from 'next';
import { createProxyMiddleware } from 'http-proxy-middleware';

import handler from '@/../pages/api/[...all]';

const mockProxy = jest.fn();

jest.mock('http-proxy-middleware', () => ({
  createProxyMiddleware: jest.fn(() => mockProxy),
}));

const sendRequest = () => {
  const req: NextApiRequest = Object.create(null);
  const res: NextApiResponse = Object.create(null);
  return handler(req, res);
};

describe('/api proxy route', () => {
  it('sends every request through one proxy', async () => {
    await sendRequest();
    await sendRequest();
    await sendRequest();

    expect(createProxyMiddleware).toHaveBeenCalledTimes(1);
    expect(mockProxy).toHaveBeenCalledTimes(3);
  });
});
