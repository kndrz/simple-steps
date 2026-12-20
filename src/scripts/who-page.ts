/**
 * "Who is learning?" page: pick a learner, add one (a picture by tap, a name if they like),
 * change a name, or remove a learner with their progress (asked twice, it cannot be undone).
 */
import { $ as find, must } from '../lib/client/ui';
import { deleteLearner, progressStore } from '../lib/progress';
import type { Profile } from '../lib/progress/types';
import { markAsked, nameOf, pictureOf, renderTiles, showPicture } from './learner';

const page = document.querySelector<HTMLElement>('[data-who-page]');
if (page) {
  const store = progressStore();
  const max = Number(page.dataset.max);
  const $ = <T extends HTMLElement>(selector: string) => find<T>(selector, page);
  const list = $('[data-who-list]');
  const addRow = $('[data-who-add-row]');
  const full = $('[data-who-full]');
  const form = $<HTMLFormElement>('[data-who-form]');
  const formTitle = $('[data-who-form-title]');
  const nameInput = $<HTMLInputElement>('#who-name');
  const manage = $<HTMLDetailsElement>('[data-who-manage]');
  const manageList = $('[data-who-manage-list]');
  const manageItem = $<HTMLTemplateElement>('template[data-who-manage-item]');
  const pictures = [...form.querySelectorAll<HTMLInputElement>('input[name="picture"]')];
  const label = (p: Profile) => nameOf(p) ?? list.dataset.unnamed ?? '';
  const withName = (el: HTMLElement, p: Profile) => (el.dataset.text ?? '').replace('{name}', label(p));
  let editing: string | null = null;

  $('[data-who-noscript]').hidden = true;

  const render = () => {
    renderTiles(list, store, () => {
      location.href = must(page.dataset.home, 'data-home');
    });
    const count = store.listProfiles().length;
    addRow.hidden = count >= max || !form.hidden;
    full.hidden = count < max;
    manage.hidden = false;
    manageList.replaceChildren(...store.listProfiles().map(manageRow));
  };

  const manageRow = (profile: Profile) => {
    const item = must(manageItem.content.firstElementChild, 'the learner row in its template').cloneNode(true) as HTMLElement;
    const q = <T extends HTMLElement>(selector: string) => find<T>(selector, item);
    showPicture(q('[data-learner-picture]'), profile);
    q('[data-name]').textContent = label(profile);
    const actions = q('[data-actions]');
    const confirm = q('[data-confirm]');
    const edit = q<HTMLButtonElement>('[data-edit]');
    const remove = q<HTMLButtonElement>('[data-remove]');
    const question = q('[data-question]');
    edit.textContent = withName(edit, profile);
    remove.textContent = withName(remove, profile);
    question.textContent = withName(question, profile);
    edit.addEventListener('click', () => openForm(profile));
    remove.addEventListener('click', () => {
      actions.hidden = true;
      confirm.hidden = false;
      question.focus();
    });
    q('[data-no]').addEventListener('click', () => {
      confirm.hidden = true;
      actions.hidden = false;
      remove.focus();
    });
    q('[data-yes]').addEventListener('click', () => {
      deleteLearner(profile.id);
      render();
      manage.querySelector<HTMLElement>('summary')?.focus();
    });
    return item;
  };

  const openForm = (profile?: Profile) => {
    editing = profile?.id ?? null;
    formTitle.textContent = (profile ? formTitle.dataset.edit : formTitle.dataset.new) ?? '';
    nameInput.value = profile ? (nameOf(profile) ?? '') : '';
    // A new learner starts on a picture nobody uses yet.
    const used = new Set<string>(store.listProfiles().map(pictureOf));
    const wanted = profile ? pictureOf(profile) : pictures.find((r) => !used.has(r.value))?.value;
    const pick = pictures.find((r) => r.value === wanted) ?? pictures[0];
    if (pick) pick.checked = true;
    form.hidden = false;
    addRow.hidden = true;
    formTitle.focus();
  };

  $('[data-who-add]').addEventListener('click', () => openForm());
  $('[data-who-cancel]').addEventListener('click', () => {
    form.hidden = true;
    render();
    if (!addRow.hidden) $<HTMLButtonElement>('[data-who-add]').focus();
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const picture = pictures.find((r) => r.checked)?.value ?? pictures[0]?.value ?? '';
    const name = nameInput.value.trim() || picture; // no name typed: the picture stands for the learner
    if (editing) {
      store.renameProfile(editing, name, picture);
      form.hidden = true;
      render();
      manage.querySelector<HTMLElement>('summary')?.focus();
      return;
    }
    const created = store.createProfile(name, picture);
    store.setActiveProfile(created.id);
    markAsked();
    location.href = must(page.dataset.home, 'data-home');
  });

  render();
}
