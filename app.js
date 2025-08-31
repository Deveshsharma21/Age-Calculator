const btn = document.querySelector('#calculate');
const input = document.getElementById('birthday');
const result = document.querySelector('#age');

function calculateAge() {
    const birthdayValue = input.value;
    if (birthdayValue == '') {
        alert('please enter your birthdate')
    } else {
        const age = getAge(birthdayValue)
        result.innerHTML = `Your age is ${age} ${age > 1 ? 'years' : 'year'} old`
    }
};

btn.addEventListener('click', calculateAge);

function getAge(birthdayValue) {
    const currentDate = new Date();
    const birthdate = new Date(birthdayValue);

    let age = currentDate.getFullYear() - birthdate.getFullYear();

    const month = currentDate.getMonth() - birthdate.getMonth();

    if (month < 0 || (month == 0 && currentDate.getDate() < birthdate.getDate())) {
        age--;
    }
    return age;
};