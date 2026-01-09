export default function handler(req, res) {
  const { code, state, error, error_description } = req.query || {};
  const base = process.env.OAUTH_FORWARD_TO;

  if (!base) {
    res.status(500).send("Missing env var OAUTH_FORWARD_TO");
    return;
  }

  const url = new URL(base);
  if (error) url.searchParams.set("error", String(error));
  if (error_description) url.searchParams.set("error_description", String(error_description));
  if (code) url.searchParams.set("code", String(code));
  if (state) url.searchParams.set("state", String(state));

  res.setHeader("Cache-Control", "no-store");
  res.redirect(302, url.toString());
}
