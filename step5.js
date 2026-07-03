//設問１.3
const inputfield = document.getElementById('input');
const result = document.getElementById('result');

const button = document.getElementById("button");
button.addEventListener("click", function () {
  if (inputfield.value === "") {
    alert("入力値が空です。");
    return;
  }
  result.textContent = inputfield.value;
  result.classList.toggle("highlight");
});

//設問２
const background = document.getElementById("backgroundcolor");
background.addEventListener("click", changecolor);

const colors = ["lightblue", "lightgreen", "lightcoral"];

let i = 0;

const body = document.body;

function changecolor() {
  body.style.backgroundColor = colors[i];
  i++;

  if (i >= colors.length) {
    i = 0;
  }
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
