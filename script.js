// поиск по названию и тегам
function search() {
    var text = document.getElementById('query').value.toLowerCase().trim();
    var type = document.getElementById('type').value;
    var cards = document.querySelectorAll('.item');
    var found = 0;

    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var words = (card.querySelector('h3').textContent + ' ' + card.dataset.tags).toLowerCase();

        if (words.includes(text) && (type == 'all' || type == card.dataset.type)) {
            card.style.display = 'block';
            found++;
        } else {
            card.style.display = 'none';
        }
    }

    document.getElementById('empty').style.display = found == 0 ? 'block' : 'none';
}

function goToResults() {
    var id = document.getElementById('type').value == 'sticker' ? 'stickers' : 'icons';
    document.getElementById(id).scrollIntoView();
}

function showType(type) {
    document.getElementById('type').value = type;
    document.getElementById('query').value = '';
    search();
    goToResults();
}

function toggle(id) {
    document.getElementById(id).classList.toggle('hidden');
}

// коллекция
var collection = [];

function addToCollection(name) {
    if (!collection.includes(name)) {
        collection.push(name);
    }
    document.getElementById('collection').textContent = collection.join(', ');
}

function clearCollection() {
    collection = [];
    document.getElementById('collection').textContent = 'Пока пусто';
}

// редактор
function changeColor(color) {
    document.getElementById('star').style.color = color;
}

function changeSize(size) {
    document.getElementById('star').style.fontSize = size + 'px';
}

// вход и регистрация
var isRegister = false;

function changeMode() {
    isRegister = !isRegister;
    document.getElementById('title').textContent = isRegister ? 'Регистрация' : 'Вход';
    document.getElementById('send').textContent = isRegister ? 'Создать аккаунт' : 'Войти';
    document.getElementById('switch').textContent = isRegister ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Зарегистрироваться';
    document.getElementById('pass2').classList.toggle('hidden');
    document.getElementById('message').textContent = '';
}

function send() {
    var name = document.getElementById('name').value;
    var pass = document.getElementById('pass').value;
    var message = document.getElementById('message');

    if (name == '' || pass == '') {
        message.textContent = 'Заполните все поля';
    } else if (isRegister && pass != document.getElementById('pass2').value) {
        message.textContent = 'Пароли не совпадают';
    } else if (isRegister) {
        message.textContent = 'Вы зарегистрированы, ' + name;
    } else {
        message.textContent = 'Добро пожаловать, ' + name;
    }
}
