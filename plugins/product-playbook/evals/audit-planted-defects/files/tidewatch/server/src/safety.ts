// Used for alert mails and the web app.
export const isUnsafe = (swellMetres: number, windKnots: number) => swellMetres > 2.5 || windKnots > 20;
