import type { Express, RequestHandler } from 'express';

export interface HttpSecurityOptions {
  nodeEnv: 'development' | 'test' | 'production';
  trustProxyHops: number;
}

export function configureTrustProxy(app: Express, hops: number): void {
  app.set('trust proxy', hops);
}

export function securityHeaders(nodeEnv: HttpSecurityOptions['nodeEnv']): RequestHandler {
  return (_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'; base-uri 'none'");
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    if (nodeEnv === 'production') res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    next();
  };
}

