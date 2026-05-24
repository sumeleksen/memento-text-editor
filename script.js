class Memento{

    constructor(text,date){

        this.text = text;
        this.date = date;

    }

    getText(){

        return this.text;

    }

    getDate(){

        return this.date;

    }

}

class TextEditor{

    constructor(){

        this.text = "";

    }

    write(text){

        this.text = text;

    }

    save(){

        return new Memento(
            this.text,
            new Date().toLocaleString()
        );

    }

    restore(memento){

        this.text = memento.getText();

    }

}

class Caretaker{

    constructor(){

        this.history = [];

    }

    add(memento){

        this.history.push(memento);

    }

    undo(){

        return this.history.pop();

    }

}

const editor = new TextEditor();
const caretaker = new Caretaker();

const textarea =
document.getElementById("editor");

textarea.addEventListener(
    "input",
    updateStats
);

function updateStats(){

    document.getElementById("charCount")
    .innerText =
    "Символов: " + textarea.value.length;

    document.getElementById("saveCount")
    .innerText =
    "Сохранений: " + caretaker.history.length;

}

function saveState(){

    const text = textarea.value;

    if(text.trim() === ""){

        alert("Введите текст!");
        return;

    }

    editor.write(text);

    caretaker.add(editor.save());

    renderHistory();

    updateStats();

    alert("Состояние сохранено!");

}

function restoreLast(){

    if(caretaker.history.length === 0){

        alert("Нет сохранений!");
        return;

    }

    const memento = caretaker.undo();

    editor.restore(memento);

    textarea.value = editor.text;

    renderHistory();

    updateStats();

    alert("Последнее состояние восстановлено!");

}

function restoreSpecific(index){

    const memento =
    caretaker.history[index];

    editor.restore(memento);

    textarea.value = editor.text;

}

function clearEditor(){

    textarea.value = "";

    updateStats();

}

function renderHistory(){

    const historyDiv =
    document.getElementById("history");

    historyDiv.innerHTML = "";

    caretaker.history.forEach(
        (item,index)=>{

        historyDiv.innerHTML += `

        <div class="history-item">

            <h3>
                Сохранение ${index+1}
            </h3>

            <p>
                ${item.getText()}
            </p>

            <br>

            <small>
                ${item.getDate()}
            </small>

            <br>

            <button
            onclick="restoreSpecific(${index})"
            >
                Восстановить
            </button>

        </div>

        `;

    });

}