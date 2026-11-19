//Declare Parts
let button = document.querySelectorAll('button');
let buildButton = document.getElementById('build');
let workout = [];
let pushDay = [];
let pullDay = [];
let squatDay = [];

//Excercises
const push = ['Negative Push-Ups', 'Scapula Push-Ups', 'Plank Hold', 'Normal Push-Ups', 'Tricep Extensions', 'Diamond Push-Ups', 'Wide Push-Ups', 'Archer Push-Ups', 'Explosive Push-Ups', 'One-Arm Push-Ups'];
const pull = ['Bent Over Barbell Rows', 'Passive Hang', 'Australian Pull-Ups', 'Scapula Pull-Ups', 'Band Assisted Pull-Ups', 'Negative Pull-Ups', 'Pull-Ups'];
const squat = ['Deep Squats', 'Narrow Stance Squats', 'Bodyweight Squats', 'Bulgarian Split Squats', 'Cossack Squats', 'Pistol Squats Easier Variants', 'Pistol Squats'];

//Levels
    //Push
    const levelOnePush = ['type: push', {exercise: push[0], tempo: '4000', reps: '8', sets: '3', rest: '120sec' }, 
                                        {exercise: push[1], tempo: '2010', reps: '8', sets: '4', rest: '120sec'}, 
                                        {exercise: push[2], tempo: '60000', reps: '1', sets: '4', rest: '120sec'}];
    const levelTwoPush = ['type: push', {exercise: push[3], tempo: '2010', reps: '12', sets: '3', rest: '120sec'}, 
                                        {exercise: push[0], tempo: '4000', reps: '8', sets: '3', rest: '120sec'}, 
                            {superset: [{exercise: push[1], tempo: '2010', reps: '8'}, {exercise: push[2], tempo: '60000', reps: '1'}], sets: '4', rest: '180sec'}];
    const levelThreePush = ['type: push', {exercise: push[4], tempo: '2010', reps: '8', sets: '3', rest: '120sec'}, 
                                          {exercise: push[5], tempo: '2010', reps: '15', sets: '3', rest: '120sec'}, 
                                          {exercise: push[6], tempo: '2010', reps: '6', sets: '3', rest: '90sec'}, 
                              {superset: [{exercise: push[3], tempo: '2010', reps: '8'}, {exercise: push[0], tempo: '4000', reps: '4'}], sets: '3', rest: '180sec'}];
    const levelFourPush = ['type: push', {exercise: push[7], tempo: '2010', reps: '2 each arm', sets: '3', rest: '120sec'}, 
                                         {exercise: push[8], tempo: '1010', reps: '6', sets: '2', rest: '120sec'}, 
                                         {exercise: push[5], tempo: '2010', reps: '10', sets: '2', rest: '120sec'}, 
                             {superset: [{exercise: push[3], tempo: '2010', reps: '10'}, {exercise: push[2], tempo: '60000', reps: '1'}], sets: '3', rest: '180sec'}];
    const levelFivePush = ['type: push', {exercise: push[9], tempo: '2010', reps: '1 each arm', sets: '3', rest: '120sec'}, 
                             {superset: [{exercise: push[7], tempo: '2010', reps: '4 each arm'}, {exercise: push[3], tempo: '2010', reps: '6'}], sets: '5', rest: '120sec'}, 
                             {superset: [{exercise: push[5], tempo: '2010', reps: '5'}, {exercise: push[6], tempo: '2010', reps: '5'}], sets: '4', rest: '180sec'}];
    //Pull
    const levelOnePull = ['type: pull', {superset: [{exercise: pull[0], tempo: '2010', reps: '15'}, {exercise: pull[1], tempo: '60000', reps: '1'}], sets: '3', rest: '180sec'}];
    const levelTwoPull = ['type: pull', {superset: [{exercise: pull[2], tempo: '2010', reps: '12'}, {exercise: pull[3], tempo: '2010', reps: '12'}], sets: '3', rest: '180sec'}];
    const levelThreePull = ['type: pull', {exercise: pull[4], tempo: '2010', reps: '6', sets: '3', rest: '180sec'}, 
                              {superset: [{exercise: pull[2], tempo: '2010', reps: '12'}, {exercise: pull[3], tempo: '2010', reps: '12'}], sets: '4', rest: '180sec'}];
    const levelFourPull = ['type: pull', {exercise: pull[5], tempo: '10000', reps: '1', sets: '5', rest: '60sec'}, 
                                         {exercise: pull[4], tempo: '2010', reps: '6', sets: '3', rest: '180sec'}, 
                             {superset: [{exercise: pull[2], tempo: '2010', reps: '8'}, {exercise: pull[1], tempo: '30000', reps: '1'}, {exercise: pull[3], tempo: '2010', reps: '5'}], sets: '3', rest: '180sec'}];
    const levelFivePull = ['type: pull', {exercise: pull[6], tempo: '2010', reps: '3', sets: '3', rest: '180sec'}, 
                                         {exercise: pull[4], tempo: '2010', reps: '10', sets: '3', rest: '180sec'}, 
                             {superset: [{exercise: pull[2], tempo: '2010', reps: '8'}, {exercise: pull[3], tempo: '2010', reps: '5'}, {exercise: pull[1], tempo: '30000', reps: '1'}], sets: '3', rest: '180sec'}];
    //Squat
    const levelOneSquat = ['type: squat', {exercise: squat[0], tempo: '2010', reps: '12', sets: '3', rest: '120sec'}, 
                                          {exercise: squat[1], tempo: '2010', reps: '12', sets: '3', rest: '120sec'}, 
                                          {exercise: squat[2], tempo: '2010', reps: '15', sets: '3', rest: '120sec'}];
    const levelTwoSquat = ['type: squat', {exercise: squat[3], tempo: '3010', reps: '6 each leg', sets: '3', rest: '180sec'}, 
                              {superset: [{exercise: squat[1], tempo: '2010', reps: '10'}, {exercise: squat[0], tempo: '3010', reps: '10'}], sets: '3', rest: '180sec'}];
    const levelThreeSquat = ['type: squat', {exercise: squat[4], tempo: '2010', reps: '6 each leg', sets: '3', rest: '120sec'}, 
                                            {exercise: squat[3], tempo: '2010', reps: '8 each leg', sets: '3', rest: '120sec'}, 
                                {superset: [{exercise: squat[1], tempo: '2010', reps: '8'}, {exercise: squat[0], tempo: '3010', reps: '8'}], sets: '3', rest: '180sec'}];
    const levelFourSquat = ['type: squat', {exercise: squat[5], tempo: '3010', reps: '10 each leg', sets: '3', rest: '120sec'}, 
                                           {exercise: squat[4], tempo: '2010', reps: '8 each leg', sets: '3', rest: '100sec'}, 
                                           {exercise: squat[3], tempo: '2010', reps: '10 each leg', sets: '3', rest: '100sec'}, 
                                           {exercise: squat[0], tempo: '3010', reps: '12', sets: '3', rest: '100sec'}];
    const levelFiveSquat = ['type: squat', {exercise: squat[6], tempo: '2020', reps: '3 each leg', sets: '3', rest: '120sec'}, 
                                           {exercise: squat[5], tempo: '3010', reps: '6 each leg', sets: '2', rest: '120sec'}, 
                                           {exercise: squat[4], tempo: '2010', reps: '8 each leg', sets: '3', rest: '120sec'}, 
                               {superset: [{exercise: squat[3], tempo: '2010', reps: '10 each leg'}, {exercise: squat[0], tempo: '3010', reps: '10'}], sets: '3', rest: '120sec'}];
//Button Events
    //Modal Display
    function changeDisplay(hovered) {
        let modal = hovered.nextElementSibling;
        modal.style.display = 'block';
    }
    function revertDisplay(left) {
        let modal = left.nextElementSibling;
        modal.style.display = "none";
    }
    //Level Selection
    function reportSelection(clicked) {
        let selected = clicked.id;
        let toAdd = eval(clicked.id).slice();
        if (selected.includes("Push")) {
            if (toAdd[0] == 'type: push') {
                toAdd.shift();
                pushDay = toAdd.slice();
            }
        } else if (selected.includes("Pull")){
            if (toAdd[0] == 'type: pull') {
                toAdd.shift();
                pullDay = toAdd.slice();
            }
        } else if (selected.includes("Squat")) {
                toAdd.shift();
                squatDay = toAdd.slice();
        }
    }
function buildWorkout() {
        if (workout[0]) {
            workout.splice(0, Infinity);
        }
    while (pushDay[0] || pullDay[0] || squatDay[0]) {
        if (pushDay[0]) {
            workout.push(pushDay[0]);
            pushDay.shift();
        }
        if (pullDay[0]) {
            workout.push(pullDay[0]);
            pullDay.shift();
        }
        if (squatDay[0]) {
            workout.push(squatDay[0]);
            squatDay.shift();
        }
    }
    console.log(workout);
}