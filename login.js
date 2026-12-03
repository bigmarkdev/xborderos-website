const WORKSPACE_API = 'https://api.xborderos.com/api/v1/public/merchant-portals';

const form = document.querySelector('#workspace-finder');
const input = document.querySelector('#workspace-slug');
const status = document.querySelector('#workspace-status');
const result = document.querySelector('#workspace-result');
const logo = document.querySelector('#workspace-logo');
const company = document.querySelector('#workspace-company');
const workspaceUrl = document.querySelector('#workspace-url');
const openLink = document.querySelector('#workspace-open');
const exampleButton = document.querySelector('#example-workspace');

function normalizeSlug(value) {
  return value.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
}

function showWorkspace(slug, workspace) {
  const hostname = `${slug}.pos.xborderos.com`;
  const initials = workspace.companyName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
  logo.textContent = workspace.logoUrl ? '' : initials;
  logo.style.backgroundColor = '#2563eb';
  logo.style.backgroundImage = workspace.logoUrl ? `url("${workspace.logoUrl.replace(/["\\]/g, '\\$&')}")` : '';
  logo.style.backgroundPosition = 'center';
  logo.style.backgroundRepeat = 'no-repeat';
  logo.style.backgroundSize = 'contain';
  company.textContent = workspace.companyName;
  workspaceUrl.textContent = hostname;
  openLink.href = `https://${hostname}`;
  result.hidden = false;
  status.textContent = 'Workspace found.';
  status.className = 'workspace-status success';
}

function showNotFound() {
  result.hidden = true;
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
  result.hidden = true;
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
    result.hidden = true;
    status.textContent = 'Workspace lookup is temporarily unavailable. Please try again.';
    status.className = 'workspace-status error';
  }
});

exampleButton.addEventListener('click', () => {
  input.value = 'michahotels';
  input.focus();
});
