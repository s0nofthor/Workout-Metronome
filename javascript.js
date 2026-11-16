let button = document.querySelectorAll('button');

//Excercises
const push = ['Negative Push-Ups', 'Scapula Push-Ups', 'Plank Hold', 'Normal Push-Ups', 'Tricep Extensions', 'Diamond Push-Ups', 'Wide Push-Ups', 'Archer Push-Ups', 'Explosive Push-Ups', 'One-Arm Push-Ups'];
const pull = ['Bent Over Barbell Rows', 'Passive Hang', 'Australian Pull-Ups', 'Scapula Pull-Ups', 'Band Assisted Pull-Ups', 'Negative Pull-Ups', 'Pull-Ups'];
const squat = ['Deep Squats', 'Narrow Stance Squats', 'Bodyweight Squats', 'Bulgarian Split Squats', 'Cossack Squats', 'Pistol Squats Easier Variants', 'Pistol Squats'];

function changeDisplay(hovered) {
    let modal = hovered.nextElementSibling;
    modal.style.display = 'block';
}
function revertDisplay(left) {
    let modal = left.nextElementSibling;
    modal.style.display = "none";
}

function reportSelection(clicked) {
    let selectBox = clicked.parentElement;
    let holder = selectBox.parentElement;
    let type = holder.previousElementSibling;
    let selection = `${type.innerText} ${clicked.innerText}`
    console.log(selection);
}