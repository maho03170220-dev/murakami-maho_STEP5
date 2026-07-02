//設問１
const inputfield = document.getElementById('input');

const result = document.getElementById('result');

const button = document.getElementById("button");
button.addEventListener("click", function () {
  result.textContent = inputfield.value;
  if (inputfield.value === "") {
    result.textContent = "入力が空です";
  }
});

//設問２
const background = document.getElementById("backgroundcolor");

background.addEventListener("click", changecolor);

const colors = ["lightblue", "lightgreen", "lightcoral"];

let i = 0;

const text = document.getElementById('result');

function changecolor() {
  text.style.backgroundColor = colors[i];
  i++;

  if (i >= colors.length) {
    i = 0;
  }
}

//設問３
const togglebutton = document.getElementById('button');
togglebutton.addEventListener("click", highlight);
function highlight() {
  text.classList.toggle("highlight");
}

//設問４,5,6
const count = document.getElementById("count");
const tablebody = document.getElementById("tableBody");
const addbutton = document.getElementById('addbutton');


addbutton.addEventListener("click", tables);

function tables() {
  if (inputfield.value === "") {
    return;
  }

  const tr = document.createElement("tr");
  const td = document.createElement("td");
  td.textContent = inputfield.value;

  const td2 = document.createElement("td");

  const deletebutton = document.createElement("button");
  deletebutton.textContent = "削除";

  deletebutton.addEventListener("click", function () {
    tr.remove();
    count.textContent = tablebody.children.length;

    if (tablebody.children.length < 3) {
      togglebutton.style.display = "inline-block";
    }
  });

  td2.appendChild(deletebutton);

  tr.appendChild(td);
  tr.appendChild(td2);

  tablebody.appendChild(tr);



  if (tablebody.children.length >= 3) {
    togglebutton.style.display = "none";
  }

  if (tablebody.children.length > 3) {
    tablebody.removeChild(tablebody.firstElementChild);
  }

  count.textContent = tablebody.children.length;

  inputfield.value = "";

}

//設問７

for (let i = 1; i <= 5; i++) {
  console.log(`${i}回目のループです`);
}
