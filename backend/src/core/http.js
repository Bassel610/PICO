/** Conventional response helpers — keeps controllers from sprinkling status codes. */
export const ok = (res, data) => res.status(200).json(data);
export const created = (res, data) => res.status(201).json(data);
export const noContent = (res) => res.status(204).end();
