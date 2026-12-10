'use strict';

const form = document.querySelector('.feedback-form');
const preview = document.querySelector('.form-preview');
const previewDetails = document.querySelector('#preview-details');
const previewMessage = document.querySelector('#preview-message');
const status = document.querySelector('#form-status');
const submitButton = form.querySelector('button[type="submit"]');
const nameField = form.elements.namedItem('name');
const messageField = form.elements.namedItem('message');

function clearPreview() {
  preview.hidden = true;
  previewDetails.replaceChildren();
  previewMessage.textContent = '';
  status.textContent = '';
}

function checkTextRequired(field) {
  const isWhitespaceOnly = field.value !== '' && !field.value.trim();
  field.setCustomValidity(isWhitespaceOnly ? 'Введите текст.' : '');
}

form.addEventListener('input', ({ target }) => {
  if (target === nameField || target === messageField) {
    checkTextRequired(target);
  }
  clearPreview();
});

form.addEventListener('reset', () => {
  nameField.setCustomValidity('');
  messageField.setCustomValidity('');
  clearPreview();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  checkTextRequired(nameField);
  checkTextRequired(messageField);
  if (!form.reportValidity()) {
    return;
  }

  const fields = new FormData(form);
  const details = [
    ['Автор', fields.get('name').trim()],
    ['Почта', fields.has('showEmail') ? fields.get('email') : ''],
    ['Кампус', fields.get('campus').trim()],
    ['Курс', fields.get('year')],
    ['Тип обращения', fields.get('kind')],
    ['Тема', fields.get('topic')],
    ['Дата события', fields.get('eventDate').split('-').reverse().join('.')],
  ];

  previewDetails.replaceChildren();
  for (const [label, value] of details) {
    if (!value) {
      continue;
    }
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    previewDetails.append(term, description);
  }

  previewMessage.textContent = fields.get('message').trim();
  preview.hidden = false;
  status.textContent = 'Поля проверены. Сообщение доступно в предпросмотре до закрытия страницы.';
});

submitButton.disabled = false;
