let button = document.querySelectorAll('button');

//Excercises
const push = ['Negative Push-Ups', 'Scapula Push-Ups', 'Plank Hold', 'Normal Push-Ups', 'Tricep Extensions', 'Diamond Push-Ups', 'Wide Push-Ups', 'Archer Push-Ups', 'Explosive Push-Ups', 'One-Arm Push-Ups'];
const pull = ['Bent Over Barbell Rows', 'Passive Hang', 'Australian Pull-Ups', 'Scapula Pull-Ups', 'Band Assisted Pull-Ups', 'Negative Pull-Ups', 'Pull-Ups'];
const squat = ['Deep Squats', 'Narrow Stance Squats', 'Bodyweight Squats', 'Bulgarian Split Squats', 'Cossack Squats', 'Pistol Squats Easier Variants', 'Pistol Squats'];

//Levels
    //Push
    const LevelOnePush = [{exercise: push[0], tempo: '4000', reps: '8', sets: '3', rest: '120sec' }, 
                          {exercise: push[1], tempo: '2010', reps: '8', sets: '4', rest: '120sec'}, 
                          {exercise: push[2], tempo: '60000', reps: '1', sets: '4', rest: '120sec'}];
    const LevelTwoPush = [{exercise: push[3], tempo: '2010', reps: '12', sets: '3', rest: '120sec'}, 
                          {exercise: push[0], tempo: '4000', reps: '8', sets: '3', rest: '120sec'}, 
              {superset: [{exercise: push[1], tempo: '2010', reps: '8'}, {exercise: push[2], tempo: '60000', reps: '1'}], sets: '4', rest: '180sec'}];
    const LevelThreePush = [{exercise: push[4], tempo: '2010', reps: '8', sets: '3', rest: '120sec'}, 
                            {exercise: push[5], tempo: '2010', reps: '15', sets: '3', rest: '120sec'}, 
                            {exercise: push[6], tempo: '2010', reps: '6', sets: '3', rest: '90sec'}, 
                {superset: [{exercise: push[3], tempo: '2010', reps: '8'}, {exercise: push[0], tempo: '4000', reps: '4'}], sets: '3', rest: '180sec'}];
    const LevelFourPush = [{exercise: push[7], tempo: '2010', reps: '2 each arm', sets: '3', rest: '120sec'}, 
                           {exercise: push[8], tempo: '1010', reps: '6', sets: '2', rest: '120sec'}, 
                           {exercise: push[5], tempo: '2010', reps: '10', sets: '2', rest: '120sec'}, 
               {superset: [{exercise: push[3], tempo: '2010', reps: '10'}, {exercise: push[2], tempo: '60000', reps: '1'}], sets: '3', rest: '180sec'}];
    const LevelFivePush = [{exercise: push[9], tempo: '2010', reps: '1 each arm', sets: '3', rest: '120sec'}, 
               {superset: [{exercise: push[7], tempo: '2010', reps: '4 each arm'}, {exercise: push[3], tempo: '2010', reps: '6'}], sets: '5', rest: '120sec'}, 
               {superset: [{exercise: push[5], tempo: '2010', reps: '5'}, {exercise: push[6], tempo: '2010', reps: '5'}], sets: '4', rest: '180sec'}];
    //Pull
    const LevelOnePull = [{superset: [{exercise: pull[0], tempo: '2010', reps: '15'}, 
                                      {exercise: pull[1], tempo: '60000', reps: '1'}], sets: '3', rest: '180sec'}];
    const LevelTwoPull = [{superset: [{exercise: pull[2], tempo: '2010', reps: '12'}, 
                                      {exercise: pull[3], tempo: '2010', reps: '12'}], sets: '3', rest: '180sec'}];
    const LevelThreePull = [{exercise: pull[4], tempo: '2010', reps: '6', sets: '3', rest: '180sec'}, 
                {superset: [{exercise: pull[2], tempo: '2010', reps: '12'}, 
                            {exercise: pull[3], tempo: '2010', reps: '12'}], sets: '4', rest: '180sec'}];
    const LevelFourPull = [{exercise: pull[5], tempo: '10000', reps: '1', sets: '5', rest: '60sec'}, 
                           {exercise: pull[4], tempo: '2010', reps: '6', sets: '3', rest: '180sec'}, 
               {superset: [{exercise: pull[2], tempo: '2010', reps: '8'}, {exercise: pull[1], tempo: '30000', reps: '1'}, {exercise: pull[3], tempo: '2010', reps: '5'}], sets: '3', rest: '180sec'}];
    const LevelFivePull = [{exercise: pull[6], tempo: '2010', reps: '3', sets: '3', rest: '180sec'}, 
                           {exercise: pull[4], tempo: '2010', reps: '10', sets: '3', rest: '180sec'}, 
               {superset: [{exercise: pull[2], tempo: '2010', reps: '8'}, {exercise: pull[3], tempo: '2010', reps: '5'}, {exercise: pull[1], tempo: '30000', reps: '1'}], sets: '3', rest: '180sec'}];
    //Squat
    const LevelOneSquat = [{exercise: squat[0], tempo: '2010', reps: '12', sets: '3', rest: '120sec'}, 
                           {exercise: squat[1], tempo: '2010', reps: '12', sets: '3', rest: '120sec'}, 
                           {exercise: squat[2], tempo: '2010', reps: '15', sets: '3', rest: '120sec'}];
    const LevelTwoSquat = [{exercise: squat[3], tempo: '3010', reps: '6 each leg', sets: '3', rest: '180sec'}, 
               {superset: [{exercise: squat[1], tempo: '2010', reps: '10'}, {exercise: squat[0], tempo: '3010', reps: '10'}], sets: '3', rest: '180sec'}];
    const LevelThreeSquat = [{exercise: squat[4], tempo: '2010', reps: '6 each leg', sets: '3', rest: '120sec'}, 
                             {exercise: squat[3], tempo: '2010', reps: '8 each leg', sets: '3', rest: '120sec'}, 
                 {superset: [{exercise: squat[1], tempo: '2010', reps: '8'}, {exercise: squat[0], tempo: '3010', reps: '8'}], sets: '3', rest: '180sec'}];
    const LevelFourSquat = [{exercise: squat[5], tempo: '3010', reps: '10 each leg', sets: '3', rest: '120sec'}, 
                            {exercise: squat[4], tempo: '2010', reps: '8 each leg', sets: '3', rest: '100sec'}, 
                            {exercise: squat[3], tempo: '2010', reps: '10 each leg', sets: '3', rest: '100sec'}, 
                            {exercise: squat[0], tempo: '3010', reps: '12', sets: '3', rest: '100sec'}];
    const LevelFiveSquat = [{exercise: squat[6], tempo: '2020', reps: '3 each leg', sets: '3', rest: '120sec'}, 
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
        let selectBox = clicked.parentElement;
        let holder = selectBox.parentElement;
        let type = holder.previousElementSibling;
        let selection = `${type.innerText} ${clicked.innerText}`
        console.log(selection);
    }