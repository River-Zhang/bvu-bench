// Set the public URLs when available. An empty GitHub URL keeps the page-source link.
const resources = {paper: '', github: '', hf: ''};
for (const [key,url] of Object.entries(resources)) {
  if (!url.startsWith('https://')) continue;
  const link = document.getElementById(key+'-link');
  link.href=url; link.target='_blank'; link.rel='noopener';
  link.removeAttribute('aria-disabled');
  link.querySelector('small').textContent={paper:'arXiv', github:'Research code', hf:'Resources'}[key];
}
