let button = document.querySelectorAll('button');

//Excercises
const push = ['Negative Push-Ups', 'Scapula Push-Ups', 'Plank Hold', 'Normal Push-Ups', 'Tricep Extensions', 'Diamond Push-Ups', 'Wide Push-Ups', 'Archer Push-Ups', 'Explosive Push-Ups', 'One-Arm Push-Ups'];
const pull = ['Bent Over Barbell Rows', 'Passive Hang', 'Australian Pull-Ups', 'Scapula Pull-Ups', 'Band Assisted Pull-Ups', 'Negative Pull-Ups', 'Pull-Ups'];
const squat = ['Deep Squats', 'Narrow Stance Squats', 'Bodyweight Squats', 'Bulgarian Split Squats', 'Cossack Squats', 'Pistol Squats Easier Variants', 'Pistol Squats'];

//Levels
    //Push
    const LevelOnePush = [{excercise: push[0], tempo: '4000', reps: '8', sets: '3', rest: '120sec' }, 
                          {excercise: push[1], tempo: '2010', reps: '8', sets: '4', rest: '120sec'}, 
                          {excercise: push[2], tempo: '60000', reps: '1', sets: '4', rest: '120sec'}];
    const LevelTwoPush = [{excercise: push[3], tempo: '2010', reps: '12', sets: '3', rest: '120sec'}, 
                          {excercise: push[0], tempo: '4000', reps: '8', sets: '3', rest: '120sec'}, 
              {superset: [{excercise: push[1], tempo: '2010', reps: '8'}, {excercise: push[2], tempo: '60000', reps: '1'}], sets: '4', rest: '180sec'}];
    const LevelThreePush = [{excercise: push[4], tempo: '2010', reps: '8', sets: '3', rest: '120sec'}, 
                            {excercise: push[5], tempo: '2010', reps: '15', sets: '3', rest: '120sec'}, 
                            {excercise: push[6], tempo: '2010', reps: '6', sets: '3', rest: '90sec'}, 
                {superset: [{excercise: push[3], tempo: '2010', reps: '8'}, {excercise: push[0], tempo: '4000', reps: '4'}], sets: '3', rest: '180sec'}];
    const LevelFourPush = [{excercise: push[7], tempo: '2010', reps: '2 each arm', sets: '3', rest: '120sec'}, 
                           {excercise: push[8], tempo: '1010', reps: '6', sets: '2', rest: '120sec'}, 
                           {excercise: push[5], tempo: '2010', reps: '10', sets: '2', rest: '120sec'}, 
               {superset: [{excercise: push[3], tempo: '2010', reps: '10'}, {excercise: push[2], tempo: '60000', reps: '1'}], sets: '3', rest: '180sec'}];
    const LevelFivePush = [{excercise: push[9], tempo: '2010', reps: '1 each arm', sets: '3', rest: '120sec'}, 
               {superset: [{excercise: push[7], tempo: '2010', reps: '4 each arm'}, {excercise: push[3], tempo: '2010', reps: '6'}], sets: '5', rest: '120sec'}, 
               {superset: [{excercise: push[5], tempo: '2010', reps: '5'}, {excercise: push[6], tempo: '2010', reps: '5'}], sets: '4', rest: '180sec'}];
    //Pull
    const LevelOnePull = [{superset: [{excercise: pull[0], tempo: '2010', reps: '15'}, 
                                      {excercise: pull[1], tempo: '60000', reps: '1'}], sets: '3', rest: '180sec'}];
    const LevelTwoPull = [{superset: [{excercise: pull[2], tempo: '2010', reps: '12'}, 
                                      {excercise: pull[3], tempo: '2010', reps: '12'}], sets: '3', rest: '180sec'}];
    const LevelThreePull = [{excercise: pull[4], tempo: '2010', reps: '6', sets: '3', rest: '180sec'}, 
                {superset: [{excercise: pull[2], tempo: '2010', reps: '12'}, 
                            {excercise: pull[3], tempo: '2010', reps: '12'}], sets: '4', rest: '180sec'}];
    const LevelFourPull = [{excercise: pull[5], tempo: '10000', reps: '1', sets: '5', rest: '60sec'}, 
                           {excercise: pull[4], tempo: '2010', reps: '6', sets: '3', rest: '180sec'}, 
               {superset: [{excercise: pull[2], tempo: '2010', reps: '8'}, {excercise: pull[1], tempo: '30000', reps: '1'}, {excercise: pull[3], tempo: '2010', reps: '5'}], sets: '3', rest: '180sec'}];
    const LevelFivePull = [{excercise: pull[6], tempo: '2010', reps: '3', sets: '3', rest: '180sec'}, 
                           {excercise: pull[4], tempo: '2010', reps: '10', sets: '3', rest: '180sec'}, 
               {superset: [{excercise: pull[2], tempo: '2010', reps: '8'}, {excercise: pull[3], tempo: '2010', reps: '5'}, {excercise: pull[1], tempo: '30000', reps: '1'}], sets: '3', rest: '180sec'}];
    //Squat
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