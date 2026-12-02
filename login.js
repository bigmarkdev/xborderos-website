const mockWorkspaces = Object.freeze({
  michahotels: { company: 'Micha Hotels', initials: 'MH', color: '#2563eb' },
  'lagos-grand-hotel': { company: 'Lagos Grand Hotel', initials: 'LG', color: '#0f766e' },
  acme: { company: 'Acme Commerce', initials: 'AC', color: '#7c3aed' },
});

const form = document.querySelector('#workspace-finder');
const input = document.querySelector('#workspace-slug');
const status = document.querySelector('#workspace-status');
const result = document.querySelector('#workspace-result');
const logo = document.querySelector('#workspace-logo');
const company = document.querySelector('#workspace-company');
const workspaceUrl = document.querySelector('#workspace-url');
const openLink = document.querySelector('#workspace-open');
const exampleButton = document.querySelector('#example-workspace');
const signupButton = document.querySelector('#mock-signup');

function normalizeSlug(value) {
  return value.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
}

function showWorkspace(slug, workspace) {
  const hostname = `${slug}.pos.xborderos.com`;
  logo.textContent = workspace.initials;
  logo.style.backgroundColor = workspace.color;
  company.textContent = workspace.company;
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

form.addEventListener('submit', (event) => {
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
  window.setTimeout(() => {
    const workspace = mockWorkspaces[slug];
    workspace ? showWorkspace(slug, workspace) : showNotFound();
  }, 450);
});

exampleButton.addEventListener('click', () => {
  input.value = 'michahotels';
  input.focus();
});

signupButton.addEventListener('click', () => {
  result.hidden = true;
  status.textContent = 'Workspace signup is coming soon. This is a preview for now.';
  status.className = 'workspace-status success';
});
