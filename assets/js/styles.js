let chatContainer = document.querySelector('.chat-content');
let newMessageForm = document.querySelector('.chat-form');
let newMessageInput = newMessageForm.querySelector('.chat-form-input');
let messageTemplate = document.querySelector('#message-template').content;
let newMessageTemplate = messageTemplate.querySelector('.chat-message');


let addClickHandler = function (element, button) {
  button.addEventListener('click', function () {
    element.remove();
  });
};

newMessageForm.addEventListener('submit', function (evt) {
  evt.preventDefault();

  let messageText = newMessageInput.value;
  let newMessage = newMessageTemplate.cloneNode(true);
  let newMessageText = newMessage.querySelector('.chat-message-text');
  newMessageText.textContent = messageText;

  let deleteButton = newMessage.querySelector('.chat-message-button');
  addClickHandler(newMessage, deleteButton);

  chatContainer.appendChild(newMessage);
  newMessageInput.value = '';
});

/* 

Нужно запрограммировать мессенджер. Как должна работать программа:

— Шаблон сообщения находится в теге template с
идентификатором message-template.

— В блоке сообщения (класс chat-message)
должен быть текст сообщения, кнопка удаления и имя пользователя.

— Новое сообщение добавляется в конец контейнера 
с классом chat-content.

— Чтобы добавить новое сообщение, нужно ввести 
текст в поле ввода (элемент с классом chat-form-input) и нажать кнопку «Отправить» 
(отправляет данные из формы с классом chat-form).
    
- Чтобы удалить сообщение, нужно кликнуть по кнопке
с крестиком (элемент с классом chat-message-button).
Эта кнопка появляется при наведении на сообщение.


*/