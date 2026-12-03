const WORKSPACE_API = 'https://api.xborderos.com/api/v1/public/merchant-portals';

const form = document.querySelector('#workspace-finder');
const input = document.querySelector('#workspace-slug');
const status = document.querySelector('#workspace-status');
const result = document.querySelector('#workspace-result');
const logo = document.querySelector('#workspace-logo');
const company = document.querySelector('#workspace-company');
const workspaceUrl = document.querySelector('#workspace-url');
const continueButton = document.querySelector('#workspace-continue');
let resolvedSlug = null;

function normalizeSlug(value) {
  return value.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
}
function showWorkspace(slug, workspace) {
  const hostname = `${slug}.pos.xborderos.com`;
  const placeholder = 'url("assets/icons/company-placeholder.svg")';
  const merchantLogo = workspace.logoUrl
    ? `url("${workspace.logoUrl.replace(/["\\]/g, '\\$&')}")`
    : null;
  logo.textContent = '';
  logo.style.backgroundColor = '#eef2f7';
  logo.style.backgroundImage = merchantLogo ? `${merchantLogo}, ${placeholder}` : placeholder;
  logo.style.backgroundPosition = 'center';
  logo.style.backgroundRepeat = 'no-repeat';
  logo.style.backgroundSize = 'contain';
  company.textContent = workspace.companyName;
  workspaceUrl.textContent = hostname;
  result.hidden = false;
  status.textContent = 'Workspace found.';
  status.className = 'workspace-status success';
  resolvedSlug = slug;
  continueButton.textContent = 'Continue to platform';
}

function showNotFound() {
  resolvedSlug = null;
  result.hidden = true;
  continueButton.textContent = 'Continue';
  status.textContent = 'We could not find that workspace. Check the name and try again.';
  status.className = 'workspace-status error';
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const slug = normalizeSlug(input.value);
  input.value = slug;
  if (!slug) {
    showNotFound();
    input.focus();
    return;
  }
  if (resolvedSlug === slug) {
    window.location.assign(`https://${slug}.pos.xborderos.com`);
    return;
  }
  result.hidden = true;
  continueButton.disabled = true;
  continueButton.textContent = 'Looking up…';
  status.textContent = 'Looking up your workspace…';
  status.className = 'workspace-status';
  try {
    const response = await fetch(`${WORKSPACE_API}/${encodeURIComponent(slug)}`, {
      headers: { Accept: 'application/json' },
    });
    if (response.status === 404) {
      showNotFound();
      return;
    }
    if (!response.ok) throw new Error(`Workspace lookup failed with status ${response.status}`);
    showWorkspace(slug, await response.json());
  } catch (error) {
    resolvedSlug = null;
    result.hidden = true;
    status.textContent = 'Workspace lookup is temporarily unavailable. Please try again.';
    status.className = 'workspace-status error';
    continueButton.textContent = 'Continue';
  } finally {
    continueButton.disabled = false;
  }
});

input.addEventListener('input', () => {
  if (resolvedSlug && normalizeSlug(input.value) !== resolvedSlug) {
    resolvedSlug = null;
    result.hidden = true;
    status.textContent = '';
    status.className = 'workspace-status';
    continueButton.textContent = 'Continue';
  }
});
