const numberInput = document.getElementById('numberInput');
const checkButton = document.getElementById('checkButton');
const numberList = document.getElementById('numberList');

checkButton.addEventListener('click', () => {
  const value = Number(numberInput.value);

  if (numberInput.value === '') {
    console.log('Пользователь не ввёл число.');
    return;
  }

  if (value % 2 === 0) {
    console.log(`Число ${value} является чётным.`);
  } else {
    console.log(`Число ${value} является нечётным.`);
  }
});

const numbers = [];
for (let i = 1; i <= 5; i++) {
  numbers.push(i);
}

numbers.forEach((num) => {
  const li = document.createElement('li');
  li.textContent = num;
  numberList.appendChild(li);
});