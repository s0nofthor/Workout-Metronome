//Variable List
let button = document.querySelectorAll('button');
let orderButton = document.getElementById('orderButton');
let progressionLevels = document.getElementById('progressionLevels');
let buildButton = document.getElementById('build');
let workout = [];
let pushDay = [];
let pullDay = [];
let squatDay = [];
let selected;
let workoutBox = document.getElementById('workout');
let exercises;
let focusedExercise;
const downFrequency = 432;
const oneUpFrequency = 544.29;
const twoUpFrequency = 647.27;
let currentTempo;

//Exercises
const push = ['Negative Push-Ups', 
              'Scapula Push-Ups', 
              'Plank Hold', 
              'Normal Push-Ups', 
              'Tricep Extensions', 
              'Diamond Push-Ups', 
              'Wide Push-Ups', 
              'Archer Push-Ups', 
              'Explosive Push-Ups', 
              'One-Arm Push-Ups'];

const pull = ['Bent Over Barbell Rows', 
              'Passive Hang', 
              'Australian Pull-Ups', 
              'Scapula Pull-Ups', 
              'Band Assisted Pull-Ups', 
              'Negative Pull-Ups', 
              'Pull-Ups'];

const squat = ['Deep Squats', 
               'Narrow Stance Squats', 
               'Bodyweight Squats', 
               'Bulgarian Split Squats', 
               'Cossack Squats', 
               'Pistol Squats Easier Variants', 
               'Pistol Squats'];

//Define each progression level for workouts
    //Push
    const levelOnePush = ['type: push', 
                            {exercise: push[0], 
                             tempo: '4000', 
                             reps: '8', 
                             sets: '3', 
                             rest: '120sec'}, 
                            {exercise: push[1], 
                             tempo: '2010', 
                             reps: '8', 
                             sets: '4', 
                             rest: '120sec'}, 
                            {exercise: push[2], 
                             tempo: '60000', 
                             reps: '1', 
                             sets: '4', 
                             rest: '120sec'}];

    const levelTwoPush = ['type: push', 
                            {exercise: push[3], 
                             tempo: '2010', 
                             reps: '12', 
                             sets: '3', 
                             rest: '120sec'}, 
                            {exercise: push[0], 
                             tempo: '4000', 
                             reps: '8', 
                             sets: '3', 
                             rest: '120sec'}, 
                {superset: [{exercise: push[1], 
                             tempo: '2010', 
                             reps: '8'}, 
                            {exercise: push[2], 
                             tempo: '60000', 
                             reps: '1'}], 
                                 sets: '4', 
                                 rest: '180sec'}];

    const levelThreePush = ['type: push', 
                                {exercise: push[4], 
                                 tempo: '2010', 
                                 reps: '8', 
                                 sets: '3', 
                                 rest: '120sec'}, 
                                {exercise: push[5], 
                                 tempo: '2010', 
                                 reps: '15', 
                                 sets: '3', 
                                 rest: '120sec'}, 
                                {exercise: push[6], 
                                 tempo: '2010', 
                                 reps: '6', 
                                 sets: '3', 
                                 rest: '90sec'}, 
                    {superset: [{exercise: push[3], 
                                 tempo: '2010', 
                                 reps: '8'}, 
                                {exercise: push[0], 
                                 tempo: '4000', 
                                 reps: '4'}], 
                                    sets: '3', 
                                    rest: '180sec'}];

    const levelFourPush = ['type: push', 
                                {exercise: push[7], 
                                 tempo: '2010', 
                                 reps: '2 each arm', 
                                 sets: '3', 
                                 rest: '120sec'}, 
                                {exercise: push[8], 
                                 tempo: '1010', 
                                 reps: '6', 
                                 sets: '2', 
                                 rest: '120sec'}, 
                                {exercise: push[5], 
                                 tempo: '2010', 
                                 reps: '10', 
                                 sets: '2', 
                                 rest: '120sec'}, 
                    {superset: [{exercise: push[3], 
                                 tempo: '2010', 
                                 reps: '10'}, 
                                {exercise: push[2], 
                                 tempo: '60000', 
                                 reps: '1'}], 
                                    sets: '3', 
                                    rest: '180sec'}];

    const levelFivePush = ['type: push', 
                                {exercise: push[9], 
                                 tempo: '2010', 
                                 reps: '1 each arm', 
                                 sets: '3', 
                                 rest: '120sec'}, 
                    {superset: [{exercise: push[7], 
                                 tempo: '2010', 
                                 reps: '4 each arm'}, 
                                {exercise: push[3], 
                                 tempo: '2010', 
                                 reps: '6'}], 
                                    sets: '5', 
                                    rest: '120sec'}, 
                    {superset: [{exercise: push[5], 
                                 tempo: '2010', 
                                 reps: '5'}, 
                                {exercise: push[6], 
                                 tempo: '2010', 
                                 reps: '5'}], 
                                    sets: '4', 
                                    rest: '180sec'}];
    //Pull
    const levelOnePull = ['type: pull', 
                    {superset: [{exercise: pull[0], 
                                 tempo: '2010', 
                                 reps: '15'}, 
                                {exercise: pull[1], 
                                 tempo: '60000', 
                                 reps: '1'}], 
                                 sets: '3', 
                                 rest: '180sec'}];

    const levelTwoPull = ['type: pull', 
                    {superset: [{exercise: pull[2], 
                                 tempo: '2010', 
                                 reps: '12'}, 
                                {exercise: pull[3], 
                                 tempo: '2010', 
                                 reps: '12'}], 
                                    sets: '3', 
                                    rest: '180sec'}];

    const levelThreePull = ['type: pull', 
                                {exercise: pull[4], 
                                 tempo: '2010', 
                                 reps: '6', 
                                 sets: '3', 
                                 rest: '180sec'}, 
                    {superset: [{exercise: pull[2], 
                                 tempo: '2010', 
                                 reps: '12'}, 
                                {exercise: pull[3], 
                                 tempo: '2010', 
                                 reps: '12'}], 
                                 sets: '4', 
                                 rest: '180sec'}];

    const levelFourPull = ['type: pull', 
                                {exercise: pull[5], 
                                 tempo: '10000', 
                                 reps: '1', 
                                 sets: '5', 
                                 rest: '60sec'}, 
                                {exercise: pull[4], 
                                 tempo: '2010', 
                                 reps: '6', 
                                 sets: '3', 
                                 rest: '180sec'}, 
                    {superset: [{exercise: pull[2], 
                                 tempo: '2010', 
                                 reps: '8'}, 
                                {exercise: pull[1], 
                                 tempo: '30000', 
                                 reps: '1'}, 
                                {exercise: pull[3], 
                                 tempo: '2010', 
                                 reps: '5'}], 
                                    sets: '3', 
                                    rest: '180sec'}];

    const levelFivePull = ['type: pull', 
                                {exercise: pull[6], 
                                 tempo: '2010', 
                                 reps: '3', 
                                 sets: '3', 
                                 rest: '180sec'}, 
                                {exercise: pull[4], 
                                 tempo: '2010', 
                                 reps: '10', 
                                 sets: '3', 
                                 rest: '180sec'}, 
                    {superset: [{exercise: pull[2], 
                                 tempo: '2010', 
                                 reps: '8'}, 
                                {exercise: pull[3], 
                                 tempo: '2010', 
                                 reps: '5'}, 
                                {exercise: pull[1], 
                                 tempo: '30000', 
                                 reps: '1'}], 
                                    sets: '3', 
                                    rest: '180sec'}];
    //Squat
    const levelOneSquat = ['type: squat', 
                                {exercise: squat[0], 
                                 tempo: '2010', 
                                 reps: '12', 
                                 sets: '3', 
                                 rest: '120sec'}, 
                                {exercise: squat[1], 
                                 tempo: '2010', 
                                 reps: '12', 
                                 sets: '3', 
                                 rest: '120sec'}, 
                                {exercise: squat[2], 
                                 tempo: '2010', 
                                 reps: '15', 
                                    sets: '3', 
                                    rest: '120sec'}];

    const levelTwoSquat = ['type: squat', 
                                {exercise: squat[3], 
                                 tempo: '3010', 
                                 reps: '6 each leg', 
                                 sets: '3', 
                                 rest: '180sec'}, 
                    {superset: [{exercise: squat[1], 
                                 tempo: '2010', 
                                 reps: '10'}, 
                                {exercise: squat[0], 
                                 tempo: '3010', 
                                 reps: '10'}], 
                                    sets: '3', 
                                    rest: '180sec'}];

    const levelThreeSquat = ['type: squat', 
                                {exercise: squat[4], 
                                 tempo: '2010', 
                                 reps: '6 each leg', 
                                 sets: '3', 
                                 rest: '120sec'}, 
                                {exercise: squat[3], 
                                 tempo: '2010', 
                                 reps: '8 each leg', 
                                 sets: '3', 
                                 rest: '120sec'}, 
                    {superset: [{exercise: squat[1], 
                                 tempo: '2010', 
                                 reps: '8'}, 
                                {exercise: squat[0], 
                                 tempo: '3010', 
                                 reps: '8'}], 
                                    sets: '3', 
                                    rest: '180sec'}];

    const levelFourSquat = ['type: squat', 
                                {exercise: squat[5], 
                                 tempo: '3010', 
                                 reps: '10 each leg', 
                                 sets: '3', 
                                 rest: '120sec'}, 
                                {exercise: squat[4], 
                                 tempo: '2010', 
                                 reps: '8 each leg', 
                                 sets: '3', 
                                 rest: '100sec'}, 
                                {exercise: squat[3], 
                                 tempo: '2010', 
                                 reps: '10 each leg', 
                                 sets: '3', 
                                 rest: '100sec'}, 
                                {exercise: squat[0], 
                                 tempo: '3010', 
                                 reps: '12', 
                                    sets: '3', 
                                    rest: '100sec'}];

    const levelFiveSquat = ['type: squat', 
                                {exercise: squat[6], 
                                 tempo: '2020', 
                                 reps: '3 each leg', 
                                 sets: '3', 
                                 rest: '120sec'}, 
                                {exercise: squat[5], 
                                 tempo: '3010', 
                                 reps: '6 each leg', 
                                 sets: '2', 
                                 rest: '120sec'}, 
                                {exercise: squat[4], 
                                 tempo: '2010', 
                                 reps: '8 each leg', 
                                 sets: '3', 
                                 rest: '120sec'}, 
                    {superset: [{exercise: squat[3], 
                                 tempo: '2010', 
                                 reps: '10 each leg'}, 
                                {exercise: squat[0], 
                                 tempo: '3010', 
                                 reps: '10'}], 
                                    sets: '3', 
                                    rest: '120sec'}];
//Button Events
    //Dropdown window
        //Show different ways to integrate routines
        function dropIt() {
            document.getElementById('choiceBox').style.display = 'block';
        }
        //Close dropdown window if any other part of window is clicked
        window.onclick = function(e) {
            if (!e.target.matches('.dropBtn')) {
                let dropdowns = document.getElementsByClassName('dropdownContent');
                let i;
                for (i = 0; i < dropdowns.length; i++) {
                        let openDropdown = dropdowns[i];
                        if (openDropdown.style.display = 'block') {
                            openDropdown.style.display = 'none';
                        }
                }
            }
        }
    //Modal Display
        //Show modal on hover
        function changeDisplay(hovered) {
            if (hovered.className != 'modal') {
                let modal = hovered.nextElementSibling;
                modal.style.display = 'block';
            } else {
                let modal = hovered;
                modal.style.display = 'block';
            }
        }
        //Hide modal when not hovered
        function revertDisplay(left) {
            if (left.className != 'modal') {
                let modal = left.nextElementSibling;
                modal.style.display = "none";
            } else {
                let modal = left;
                modal.style.display = 'none';
            }
        }
    //Level Selection
        function reportSelection(clicked) {
            //Log clicked element for storage
                selected = clicked.id;
                let toAdd = eval(clicked.id).slice();
            if (clicked.className == "level") {
                if (selected.includes("Push")) {
                    
                    if (orderButton.innerText == "One a day" && (pullDay[0] || squatDay[0])) {
                        document.querySelector('.selectedLevel').className = 'level';
                        if (pullDay[0]) {
                            pullDay = [];
                        } else if (squatDay[0]) {
                            squatDay = [];
                        }
                    }
                    if (toAdd[0] == 'type: push') {
                        if (pushDay[0]) {
                            let grandpeep = clicked.parentElement.parentElement.parentElement;
                            let chosen = grandpeep.querySelector('.selectedLevel');
                            chosen.className = 'level'; 
                        }
                        toAdd.shift();
                        pushDay = toAdd.slice();
                    }
                } else if (selected.includes("Pull")) {
                    if (orderButton.innerText == "One a day" && (pushDay[0] || squatDay[0])) {
                        document.querySelector('.selectedLevel').className = 'level';
                        if (pushDay[0]) {
                            pushDay = [];
                        } else if (squatDay[0]) {
                            squatDay = [];
                        }
                    }
                    if (toAdd[0] == 'type: pull') {
                        if (pullDay[0]) {
                            let grandpeep = clicked.parentElement.parentElement.parentElement;
                            let chosen = grandpeep.querySelector('.selectedLevel');
                            chosen.className = 'level';
                        }
                        toAdd.shift();
                        pullDay = toAdd.slice();
                    }
                } else if (selected.includes("Squat")) {
                    if (orderButton.innerText == "One a day" && (pushDay[0] || pullDay[0])) {
                        document.querySelector('.selectedLevel').className = 'level';
                        if (pushDay[0]) {
                            pushDay = [];
                        } else if (pullDay[0]) {
                            pullDay = [];
                        }
                    }
                    if (toAdd[0] == 'type: squat') {
                        if (squatDay[0]) {
                            let grandpeep = clicked.parentElement.parentElement.parentElement;
                            let chosen = grandpeep.querySelector('.selectedLevel');
                            chosen.className = 'level';
                        }
                        toAdd.shift();
                        squatDay = toAdd.slice();
                    }
                }
                clicked.className = "selectedLevel";
            } else if (clicked.className == "selectedLevel") {
                clicked.className = "level";
                if (selected.includes("Push")) {
                    pushDay = [];
                } else if (selected.includes("Pull")) {
                    pullDay = [];
                } else if (selected.includes("Squat")) {
                    squatDay = [];
                }
            }
        }
    //Organizing day
    function buildWorkout() {
        if (workout[0]) {
            workout.splice(0, Infinity);
            workoutBox.innerHTML = '';
        }
        if (orderButton.innerText == "Stack") {
            workout = pushDay.concat(pullDay, squatDay);
        } else if (orderButton.innerText == "One a day") {
            if (selected.includes("Push")) {
                workout = pushDay;
            } else if (selected.includes("Pull")) {
                workout = pullDay;
            } else if (selected.includes("Squat")) {
                workout = squatDay;
            }
        } else if (orderButton.innerText == "Alternating") {
            while (pushDay[0] || pullDay[0] || squatDay[0]) {
                if (pushDay[0]) {
                    workout.push(pushDay[0]);
                    pushDay[0].sets--;
                    if (pushDay[0].sets == 0) {
                        pushDay.shift();
                    }
                }
                if (pullDay[0]) {
                    workout.push(pullDay[0]);
                    pullDay[0].sets--;
                    if (pullDay[0].sets == 0) {
                        pullDay.shift();
                    }
                }
                if (squatDay[0]) {
                    workout.push(squatDay[0]);
                    squatDay[0].sets--;
                    if (squatDay[0].sets == 0) {
                        squatDay.shift();
                    }
                }
            }
        }
        let exerciseList = workout.map(item => item.exercise);
        let tempoList = workout.map(item => item.tempo);
        let repList = workout.map(item => item.reps);
        let setList = workout.map(item => item.sets);
        let restList = workout.map(item => item.rest);
        let supersetList = workout.map(item => item.superset);
        let tabindex = 0;
        for (i = exerciseList.length; i > 0; i--) {
            tabindex++;
            let exerciseBox = document.createElement('div');
                exerciseBox.className = "exerciseBox";
                exerciseBox.tabIndex = tabindex;
                exerciseBox.setAttribute('onfocus', "metronome()");
            let exercise = document.createElement('p');
            let tempoNReps = document.createElement('div');
                tempoNReps.className = "highSubBox";
                let tempo = document.createElement('p');
                    tempo.className = "tempo";
                let reps = document.createElement('p');
            let setsNRest = document.createElement('div');
                setsNRest.className = "lowSubBox";
                let sets = document.createElement('p');
                let rest = document.createElement('p');
            if (exerciseList[0] == null) {
                let superset = supersetList[0].flat();
                for (j = superset.length; j > 0; j--) {
                    let superExerciseList = superset.map(item => item.exercise);
                    let superTempoList = superset.map(item => item.tempo);
                    let superRepList = superset.map(item => item.reps);
                    let superBox = document.createElement('div');
                        superBox.className = "superBox";
                    let superExercise = document.createElement('p');
                    let superTempoNReps = document.createElement('div');
                        superTempoNReps.className = "highSubBox";
                        let superTempo = document.createElement('p');
                            superTempo.className = "tempo";
                        let superReps = document.createElement('p');
                    exerciseBox.appendChild(superBox);
                        superBox.appendChild(superExercise);
                            superExercise.innerText = superExerciseList[0];
                        superBox.appendChild(superTempoNReps);
                            superTempoNReps.appendChild(superTempo);
                                superTempo.innerText = superTempoList[0];
                            superTempoNReps.appendChild(superReps);
                    if (superRepList[0] > 1) {
                        superReps.innerText = `${superRepList[0]} reps`;
                    } else if (superRepList[0] == 1) {
                        superReps.innerText = `${superRepList[0]} rep`;
                    } else {
                        superReps.innerText = repList[0];
                    }
                    superset.shift();
                }
            } else {
                exerciseBox.appendChild(exercise);
                exerciseBox.appendChild(tempoNReps);
                    tempoNReps.appendChild(tempo);
                    tempoNReps.appendChild(reps);
            }
            exerciseBox.appendChild(setsNRest);
                setsNRest.appendChild(sets);
                setsNRest.appendChild(rest);
            exercise.innerText = exerciseList[0];
            tempo.innerText = tempoList[0];
            if (repList[0] > 1) {
                reps.innerText = `${repList[0]} reps`;
            } else if (repList[0] == 1) {
                reps.innerText = `${repList[0]} rep`;
            } else {
                reps.innerText = repList[0];
            }
            if (orderButton.innerText != "Alternating") {
                sets.innerText = `${setList[0]} sets`;
                rest.innerText = `${restList[0]} rest`;
            } else {
                rest.innerText = "90 sec rest";
            }
            workoutBox.appendChild(exerciseBox);
            exerciseList.shift();
            tempoList.shift();
            repList.shift();
            setList.shift();
            restList.shift();
            supersetList.shift();
            document.getElementById('startWorkout').style.display = 'block';
        }
        chosen = document.querySelectorAll('.selectedLevel');
        chosen.forEach(e => e.classList.replace('selectedLevel', 'level'));
        progressionLevels.style.display = 'none';
    }
    function oneADay() {
        progressionLevels.style.display = 'flex';
        document.getElementById('orderPrompt').style.display = 'none';
        if (document.getElementById('onStartChoiceBox')) {
            document.getElementById('onStartChoiceBox').id = 'choiceBox';
            document.getElementById('onStartOrganizeBox').id = 'organizeBox';
        }
        if (document.getElementsByClassName('onStartDropdownContent')) {
            let dropdown = document.getElementById('choiceBox');
            dropdown.classList.remove('onStartDropdownContent');
            dropdown.classList.add('dropdownContent');
        }
        orderButton.innerText = "One a day";
        orderButton.style.display = 'block';
        pushDay = [];
        pullDay = [];
        squatDay = [];
        let highlighted = document.getElementsByClassName('selectedLevel');
        for (let highlighted of button) {
            highlighted.classList.remove('selectedLevel');
            highlighted.classList.add('level');
        }
    }
    function stack() {
        progressionLevels.style.display = 'flex';
        document.getElementById('orderPrompt').style.display = 'none';
        if (document.getElementById('onStartChoiceBox')) {
            document.getElementById('onStartChoiceBox').id = 'choiceBox';
            document.getElementById('onStartOrganizeBox').id = 'organizeBox';
        }
        if (document.getElementsByClassName('onStartDropdownContent')) {
            let dropdown = document.getElementById('choiceBox');
            dropdown.classList.remove('onStartDropdownContent');
            dropdown.classList.add('dropdownContent');
        }
        orderButton.innerText = "Stack";
        orderButton.style.display = 'block';
        pushDay = [];
        pullDay = [];
        squatDay = [];
        let highlighted = document.getElementsByClassName('selectedLevel');
        for (let highlighted of button) {
            highlighted.classList.remove('selectedLevel');
            highlighted.classList.add('level');
        }
    }
    function alternating() {
        progressionLevels.style.display = 'flex';
        document.getElementById('orderPrompt').style.display = 'none';
        if (document.getElementById('onStartChoiceBox')) {
            document.getElementById('onStartChoiceBox').id = 'choiceBox';
            document.getElementById('onStartOrganizeBox').id = 'organizeBox';
        }
        if (document.getElementsByClassName('onStartDropdownContent')) {
            let dropdown = document.getElementById('choiceBox');
            dropdown.classList.remove('onStartDropdownContent');
            dropdown.classList.add('dropdownContent');
        }
        orderButton.innerText = "Alternating";
        orderButton.style.display = 'block';
        pushDay = [];
        pullDay = [];
        squatDay = [];
        let highlighted = document.getElementsByClassName('selectedLevel');
        for (let highlighted of button) {
            highlighted.classList.remove('selectedLevel');
            highlighted.classList.add('level');
        }
    }
    
    //Set up a timer to keep the tempo on pace
    function Timer(callback, timeInterval, errorCallback) {
        this.timeInterval = timeInterval;
        //Start timer
        this.start = () => {
            //Set expected time
            this.expected = Date.now() + this.timeInterval;
            this.timeout = setTimeout(this.round, this.timeInterval);
            console.log('Started!');
        }
        //Stop timer
        this.stop = () => {
            clearTimeout(this.timeout);
            console.log('Stopped!');
        }
        //Run callback and adjust time interval
        this.round = () => {
            let drift = Date.now() - this.expected;
            //Check if drift is greater than time interval and run error callback if true
            if (drift > this.timeInterval) {
                if (errorCallback) {
                    errorCallback();
                }
            }

            callback();
            this.expected += this.timeInterval;
            console.log(drift);
            console.log(timeInterval - drift);
            this.timeout = setTimeout(this.round, this.timeInterval - drift);
        }
    }

    let audioContext = new AudioContext();

    function downbeat() {
        let downOscillator = audioContext.createOscillator();
        downOscillator.frequency.value = downFrequency;

        downOscillator.connect(audioContext.destination);
        downOscillator.start();
        downOscillator.stop(audioContext.currentTime + 0.2);
    }
    function upbeat() {
        let oneUpOscillator = audioContext.createOscillator();
        let twoUpOscillator = audioContext.createOscillator();
        oneUpOscillator.frequency.value = oneUpFrequency;
        twoUpOscillator.frequency.value = twoUpFrequency;
            
        oneUpOscillator.connect(audioContext.destination);
        twoUpOscillator.connect(audioContext.destination);
        oneUpOscillator.start();
        twoUpOscillator.start();
        oneUpOscillator.stop(audioContext.currentTime + 0.2);
        twoUpOscillator.stop(audioContext.currentTime + 0.2);
    }
    
    function startWorkout() {
        workoutBox.style.display = 'flex';
        document.getElementById('startWorkout').style.display = 'none';
        workoutBox.firstElementChild.focus();
    }

    function metronome() {
        if (document.activeElement.className == "exerciseBox") {
        //Declare focused element as a variable
        let focused = document.activeElement;
        //Center current exercise in screen
        focused.scrollIntoView();
        //Extract tempo information for pace-setting
        if (focused.querySelector('.superBox')) {
            let topSuperBox = focused.getElementsByTagName('div')[0];
            currentTempo = topSuperBox.querySelector('.tempo').innerText;
            console.log(currentTempo);
        } else {
            currentTempo = document.activeElement.querySelector(".tempo").innerText;
        }
        let dissectedTempo = currentTempo.split('');
        let upbeatRhythmStart = eval(dissectedTempo[0]) + eval(dissectedTempo[2]);
        upbeatRhythm = upbeatRhythmStart * 1000;
        //Set pace of tempo
        const uppering = new Timer(() => {upbeat()}, upbeatRhythm);
        const lowering = new Timer(() => {downbeat()}, 1000);
        //Start timer
        lowering.start();
        uppering.start();
        //Stop timer when element loses focus
        focused.addEventListener('focusout', () => {
            lowering.stop();
            uppering.stop();
        })
    }
    }
    
    