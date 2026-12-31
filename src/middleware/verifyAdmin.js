import { createRemoteJWKSet, jwtVerify } from 'jose';

const JWKS = createRemoteJWKSet(
  new URL(`${process.env.CLIENT_URL}/api/auth/jwks`)
);

export const verifyAdmin = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).send({ msg: 'Unauthorized!' });
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).send({ msg: 'Unauthorized!' });
  }

  try {
    const { payload } = await jwtVerify(token, JWKS);

    if (payload.role !== 'admin') {
      return res.status(403).send({
        msg: 'Forbidden: Admin access required.',
      });
    }

    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).send({ msg: 'Invalid or expired token!' });
  }
};
