let strikerIndex = 0;
let nonStrikerIndex = 1;
let currentBowlerIndex = 0;
let totalBalls = 0;
let onStrike = true;
let innings = 1;
let team1Score = 0;
let team2Score = 0;
let matchDetails;
let strikeBatterName;
let nonStrikeBatterName;
let batterName;
let bowlerName;
let allBatters = [];
let allBowlers = [];
let bowlers = [];
let batters = [];
let matchStarted = false;

function promptNonEmpty(message) {
    let name = "";
    while (!name || !name.trim()) {
        name = prompt(message);
        if (name === null) {
            alert("Name cannot be empty. Please enter a name.");
            name = "";
        } else if (!name.trim()) {
            alert("Name cannot be empty. Please enter a valid name.");
        }
    }
    return name.trim();
}
if (document.body.id === "setup") {
    document.getElementById("form").addEventListener("submit", (event) => {
        event.preventDefault();
        localStorage.clear();
        const team1name = document.getElementById("team1").value;
        const team2name = document.getElementById("team2").value;
        let tosswinner = document.getElementById("Tosswinner").value;
        let tossdecision = document.getElementById("Tossdecision").value;
        if (!team1name || !team2name || !tosswinner || !tossdecision){
            alert("please fill all the fields");
            return;
        }
        
        // Normalize toss values
        if (tosswinner === "Team1") {
            tosswinner = team1name;
        } else if (tosswinner === "Team2") {
            tosswinner = team2name;
        }
        if (tossdecision) {
            tossdecision = tossdecision.charAt(0).toUpperCase() + tossdecision.slice(1);
        }

        matchDetails = { team1name, team2name, tosswinner, tossdecision, overs: 2 };
        localStorage.setItem('matchDetails', JSON.stringify(matchDetails));
        window.location.href = 'live.html';
    });
}

if (document.body.id === "live") {
    matchDetails = JSON.parse(localStorage.getItem('matchDetails'));

    // Retrieve variables from localStorage on initialization if they exist
    if (localStorage.getItem('strikerIndex') !== null) strikerIndex = parseInt(localStorage.getItem('strikerIndex'));
    if (localStorage.getItem('nonStrikerIndex') !== null) nonStrikerIndex = parseInt(localStorage.getItem('nonStrikerIndex'));
    if (localStorage.getItem('currentBowlerIndex') !== null) currentBowlerIndex = parseInt(localStorage.getItem('currentBowlerIndex'));
    if (localStorage.getItem('totalBalls') !== null) totalBalls = parseInt(localStorage.getItem('totalBalls'));
    if (localStorage.getItem('onStrike') !== null) onStrike = localStorage.getItem('onStrike') === 'true';
    if (localStorage.getItem('innings') !== null) innings = parseInt(localStorage.getItem('innings'));
    if (localStorage.getItem('team1Score') !== null) team1Score = parseInt(localStorage.getItem('team1Score'));
    if (localStorage.getItem('team2Score') !== null) team2Score = parseInt(localStorage.getItem('team2Score'));
    if (localStorage.getItem('allBatters') !== null) allBatters = JSON.parse(localStorage.getItem('allBatters'));
    if (localStorage.getItem('allBowlers') !== null) allBowlers = JSON.parse(localStorage.getItem('allBowlers'));

    function startInnings() {
        if (!matchStarted) {
            let currentBatters, currentBowlers;
            if (!localStorage.getItem('batters')) {
                 strikeBatterName = promptNonEmpty("Enter Strike Batsman name");
                 nonStrikeBatterName = promptNonEmpty("Enter Non-Strike Batsman name");
                 bowlerName = promptNonEmpty("Enter Bowler name");

                 currentBatters = [
                     { name: strikeBatterName, runs: 0, balls: 0, fours: 0, sixes: 0, status: "not out" },
                     { name: nonStrikeBatterName, runs: 0, balls: 0, fours: 0, sixes: 0, status: "not out" }
                 ];
                 currentBowlers = [
                     { name: bowlerName, overs: "0.0", maidens: 0, runs: 0, wickets: 0 }
                 ];

                 localStorage.setItem('batters', JSON.stringify(currentBatters));
                 localStorage.setItem('bowlers', JSON.stringify(currentBowlers));
                 localStorage.setItem('strikerIndex', strikerIndex);
                 localStorage.setItem('nonStrikerIndex', nonStrikerIndex);
                 localStorage.setItem('currentBowlerIndex', currentBowlerIndex);
                 localStorage.setItem('totalBalls', totalBalls);
                 localStorage.setItem('innings', innings);
                 localStorage.setItem('onStrike', onStrike);

                 if (innings === 1) {
                     localStorage.setItem('firstInningsBatters', JSON.stringify([]));
                     localStorage.setItem('firstInningsBowlers', JSON.stringify([]));
                     localStorage.setItem('firstInningsTotalBalls', '0');
                 } else {
                     localStorage.setItem('secondInningsBatters', JSON.stringify([]));
                     localStorage.setItem('secondInningsBowlers', JSON.stringify([]));
                     localStorage.setItem('secondInningsTotalBalls', '0');
                 }
            } else {
                 currentBatters = JSON.parse(localStorage.getItem('batters'));
                 currentBowlers = JSON.parse(localStorage.getItem('bowlers'));
                 strikeBatterName = currentBatters[strikerIndex]?.name || "";
                 nonStrikeBatterName = currentBatters[nonStrikerIndex]?.name || "";
                 bowlerName = currentBowlers[currentBowlerIndex]?.name || "";
            }
            matchStarted = true;
        }

        document.getElementById("S-name").innerHTML = strikeBatterName;
        document.getElementById("NS-name").innerHTML = nonStrikeBatterName;
        document.getElementById("B-name").innerHTML = bowlerName;

        saveCurrentMatchState();
    }

    startInnings();
    function saveCurrentMatchState() {
        const currentState = {
            batters: JSON.parse(localStorage.getItem('batters')) || [],
            bowlers: JSON.parse(localStorage.getItem('bowlers')) || [],
            totalBalls: totalBalls,
            innings: innings,
            team1Score: team1Score,
            team2Score: team2Score
        };
        localStorage.setItem('currentMatchState', JSON.stringify(currentState));
    }

    function update(n) {
        if (totalBalls >= 12) {
            if (innings === 1) {
                innings = 2;
                localStorage.setItem('innings', innings);
                let batters = JSON.parse(localStorage.getItem('batters')) || [];
                
                // Add the remaining two not-out batters to the first innings batters list
                let firstInningsBatters = JSON.parse(localStorage.getItem('firstInningsBatters')) || [];
                firstInningsBatters.push(...batters);
                localStorage.setItem('firstInningsBatters', JSON.stringify(firstInningsBatters));
                
                // Save first innings bowlers
                localStorage.setItem('firstInningsBowlers', localStorage.getItem('bowlers'));

                allBatters.push(...batters);
                localStorage.setItem('allBatters', JSON.stringify(allBatters));
                allBowlers.push(...JSON.parse(localStorage.getItem('bowlers')));
                localStorage.setItem('allBowlers', JSON.stringify(allBowlers));
                
                alert("Innings 1 Completed!");
                totalBalls = 0;
                strikerIndex = 0;
                nonStrikerIndex = 1;
                currentBowlerIndex = 0;
                onStrike = true;
                matchStarted = false;
                
                localStorage.setItem('strikerIndex', strikerIndex);
                localStorage.setItem('nonStrikerIndex', nonStrikerIndex);
                localStorage.setItem('currentBowlerIndex', currentBowlerIndex);
                localStorage.setItem('totalBalls', totalBalls);
                localStorage.setItem('onStrike', onStrike);
                
                localStorage.removeItem('batters');
                localStorage.removeItem('bowlers');
                
                startInnings();
                updateDisplay();
            } else {
                let batters = JSON.parse(localStorage.getItem('batters')) || [];
                
                // Add the remaining two not-out batters to the second innings batters list
                let secondInningsBatters = JSON.parse(localStorage.getItem('secondInningsBatters')) || [];
                secondInningsBatters.push(...batters);
                localStorage.setItem('secondInningsBatters', JSON.stringify(secondInningsBatters));
                
                // Save second innings bowlers
                localStorage.setItem('secondInningsBowlers', localStorage.getItem('bowlers'));

                allBatters.push(...batters);
                localStorage.setItem('allBatters', JSON.stringify(allBatters));
                allBowlers.push(...JSON.parse(localStorage.getItem('bowlers')));
                localStorage.setItem('allBowlers', JSON.stringify(allBowlers));
                
                innings = 3;
                localStorage.setItem('innings', innings);
                
                saveCurrentMatchState();
                
                alert("Match Completed!");
                window.location.href = "scorecard.html";
            }
            return;
        }

        let batters = JSON.parse(localStorage.getItem('batters')) || [];
        let bowlers = JSON.parse(localStorage.getItem('bowlers')) || [];
        let currentStrikerIndex = onStrike ? strikerIndex : nonStrikerIndex;
        let currentStriker = batters[currentStrikerIndex];
        let bowler = bowlers[currentBowlerIndex];

        if (n <= 6) {
            // Normal runs off bat
            currentStriker.runs += n;
            currentStriker.balls += 1;
            if (n === 4) currentStriker.fours += 1;
            if (n === 6) currentStriker.sixes += 1;
            
            bowler.runs += n;
            totalBalls++;
            
            if (innings === 1) {
                team1Score += n;
                localStorage.setItem('team1Score', team1Score);
            } else {
                team2Score += n;
                localStorage.setItem('team2Score', team2Score);
            }
            
            if (n === 1 || n === 3) {
                onStrike = !onStrike;
                localStorage.setItem('onStrike', onStrike);
            }
        } else if (n === 7) {
            // Wicket
            currentStriker.status = "out";
            currentStriker.balls += 1;
            
            // Save the dismissed batter to completed innings batters list
            if (innings === 1) {
                let firstInningsBatters = JSON.parse(localStorage.getItem('firstInningsBatters')) || [];
                firstInningsBatters.push({ ...currentStriker });
                localStorage.setItem('firstInningsBatters', JSON.stringify(firstInningsBatters));
            } else {
                let secondInningsBatters = JSON.parse(localStorage.getItem('secondInningsBatters')) || [];
                secondInningsBatters.push({ ...currentStriker });
                localStorage.setItem('secondInningsBatters', JSON.stringify(secondInningsBatters));
            }
            
            allBatters.push({ ...currentStriker });
            localStorage.setItem('allBatters', JSON.stringify(allBatters));
            
            bowler.wickets += 1;
            totalBalls++;
            
             let newBatsmanName = promptNonEmpty("Enter new batsman name");
            batters[currentStrikerIndex] = {
                name: newBatsmanName,
                runs: 0,
                balls: 0,
                fours: 0,
                sixes: 0,
                status: "not out"
            };
            
            if (onStrike) {
                strikeBatterName = newBatsmanName;
                document.getElementById("S-name").innerHTML = newBatsmanName;
            } else {
                nonStrikeBatterName = newBatsmanName;
                document.getElementById("NS-name").innerHTML = newBatsmanName;
            }
        } else if (n === 8) {
            // Wide
            bowler.runs += 1;
            if (innings === 1) {
                team1Score += 1;
                localStorage.setItem('team1Score', team1Score);
            } else {
                team2Score += 1;
                localStorage.setItem('team2Score', team2Score);
            }
        } else if (n === 9) {
            // Noball
            bowler.runs += 1;
            currentStriker.balls += 1;
            if (innings === 1) {
                team1Score += 1;
                localStorage.setItem('team1Score', team1Score);
            } else {
                team2Score += 1;
                localStorage.setItem('team2Score', team2Score);
            }
        } else if (n === 10 || n === 11) {
            // Byes or Leg-byes (1 run extra)
            currentStriker.balls += 1;
            totalBalls++;
            if (innings === 1) {
                team1Score += 1;
                localStorage.setItem('team1Score', team1Score);
            } else {
                team2Score += 1;
                localStorage.setItem('team2Score', team2Score);
            }
        }

        // Save innings-specific total balls
        if (innings === 1) {
            localStorage.setItem('firstInningsTotalBalls', totalBalls);
        } else if (innings === 2) {
            localStorage.setItem('secondInningsTotalBalls', totalBalls);
        }

        // If target is chased during Innings 2, complete the match early!
        if (innings === 2 && team2Score > team1Score) {
            localStorage.setItem('totalBalls', totalBalls);
            localStorage.setItem('secondInningsTotalBalls', totalBalls);
            bowler.overs = Math.floor(totalBalls / 6) + "." + (totalBalls % 6);
            
            let secondInningsBatters = JSON.parse(localStorage.getItem('secondInningsBatters')) || [];
            secondInningsBatters.push(...batters);
            localStorage.setItem('secondInningsBatters', JSON.stringify(secondInningsBatters));
            
            localStorage.setItem('secondInningsBowlers', JSON.stringify(bowlers));

            allBatters.push(...batters);
            localStorage.setItem('allBatters', JSON.stringify(allBatters));
            allBowlers.push(...bowlers);
            localStorage.setItem('allBowlers', JSON.stringify(allBowlers));
            
            innings = 3;
            localStorage.setItem('innings', innings);
            
            saveCurrentMatchState();
            
            alert("Match Completed! Target chased!");
            window.location.href = "scorecard.html";
            return;
        }

        // Save ball count and bowler overs
        localStorage.setItem('totalBalls', totalBalls);
        bowler.overs = Math.floor(totalBalls / 6) + "." + (totalBalls % 6);

        localStorage.setItem('batters', JSON.stringify(batters));
        localStorage.setItem('bowlers', JSON.stringify(bowlers));

        document.getElementById("S-runs").innerHTML = batters[strikerIndex].runs;
        document.getElementById("S-balls").innerHTML = batters[strikerIndex].balls;
        document.getElementById("S-fours").innerHTML = batters[strikerIndex].fours;
        document.getElementById("S-six").innerHTML = batters[strikerIndex].sixes;

        document.getElementById("NS-runs").innerHTML = batters[nonStrikerIndex].runs;
        document.getElementById("NS-balls").innerHTML = batters[nonStrikerIndex].balls;
        document.getElementById("NS-fours").innerHTML = batters[nonStrikerIndex].fours;
        document.getElementById("NS-six").innerHTML = batters[nonStrikerIndex].sixes;

        document.getElementById("B-runs").innerHTML = bowler.runs;
        document.getElementById("B-overs").innerHTML = bowler.overs;
        document.getElementById("B-wickets").innerHTML = bowler.wickets;

        let strikerSR = 0;
        if (batters[strikerIndex].balls > 0) {
            strikerSR = (batters[strikerIndex].runs / batters[strikerIndex].balls) * 100;
        }
        document.getElementById("S-sr").innerText = strikerSR.toFixed(2);

        let nonStrikerSR = 0;
        if (batters[nonStrikerIndex].balls > 0) {
            nonStrikerSR = (batters[nonStrikerIndex].runs / batters[nonStrikerIndex].balls) * 100;
        }
        if (document.getElementById("NS-sr")) {
            document.getElementById("NS-sr").innerText = nonStrikerSR.toFixed(2);
        }

        let oversBowled = 0;
        if (typeof bowler.overs === "string") {
            let parts = bowler.overs.split(".");
            oversBowled = parseInt(parts[0]) + (parts[1] ? parseInt(parts[1]) / 6 : 0);
        } else {
            oversBowled = bowler.overs;
        }
        let bowlerEconomy = 0;
        if (oversBowled > 0) {
            bowlerEconomy = bowler.runs / oversBowled;
        }
        document.getElementById("B-economy").innerText = bowlerEconomy.toFixed(2);

        if (totalBalls % 6 === 0 && totalBalls > 0 && totalBalls < 12) {
             let newBowlerName = promptNonEmpty("Enter new Bowler name");
            bowler = {
                name: newBowlerName,
                overs: "0.0",
                maidens: 0,
                runs: 0,
                wickets: 0
            };
            bowlers.push(bowler);
            currentBowlerIndex = bowlers.length - 1;
            localStorage.setItem('currentBowlerIndex', currentBowlerIndex);
            localStorage.setItem('bowlers', JSON.stringify(bowlers));
            document.getElementById("B-name").innerHTML = newBowlerName;

            document.getElementById("B-runs").innerHTML = 0;
            document.getElementById("B-overs").innerHTML = "0.0";
            document.getElementById("B-wickets").innerHTML = 0;
            document.getElementById("B-economy").innerText = "0.00";
        }
        
        saveCurrentMatchState();
        updateDisplay();
    }

    function updateDisplay() {
        let teamBatting, teamBowling, scoreString;
        let batters = JSON.parse(localStorage.getItem('batters'));
        let bowlers = JSON.parse(localStorage.getItem('bowlers'));
        if (!batters || !bowlers) return;
        
        let totalRuns = (innings === 1) ? team1Score : team2Score;
        
        let wicketsFallen = 0;
        if (innings === 1) {
            let firstInningsBatters = JSON.parse(localStorage.getItem('firstInningsBatters')) || [];
            wicketsFallen = firstInningsBatters.filter(b => b.status === 'out').length;
        } else {
            let secondInningsBatters = JSON.parse(localStorage.getItem('secondInningsBatters')) || [];
            wicketsFallen = secondInningsBatters.filter(b => b.status === 'out').length;
        }

        let team1 = matchDetails.team1name;
        let team2 = matchDetails.team2name;
        let tossWinner = matchDetails.tosswinner;
        let tossDecision = matchDetails.tossdecision;
    
        let battingFirst, battingSecond;
        if (tossWinner === team1 && tossDecision === "Bat") {
            battingFirst = team1;
            battingSecond = team2;
        } else if (tossWinner === team1 && tossDecision === "Bowl") {
            battingFirst = team2;
            battingSecond = team1;
        } else if (tossWinner === team2 && tossDecision === "Bat") {
            battingFirst = team2;
            battingSecond = team1;
        } else {
            battingFirst = team1;
            battingSecond = team2;
        }
        
        if (innings === 1) {
            scoreString = `${battingFirst}(${totalRuns}/${wicketsFallen}) in ${Math.floor(totalBalls / 6)}.${totalBalls % 6} overs vs ${battingSecond}`;
            document.querySelector('h1').textContent = scoreString;
        } else {
            let t1Wickets = (JSON.parse(localStorage.getItem('firstInningsBatters')) || []).filter(b => b.status === 'out').length;
            scoreString = `${battingSecond}(${totalRuns}/${wicketsFallen}) in ${Math.floor(totalBalls / 6)}.${totalBalls % 6} overs vs ${battingFirst}(${team1Score}/${t1Wickets})`;
            document.querySelector('h1').textContent = scoreString;
        }
        let sName = batters[strikerIndex].name;
        let nsName = batters[nonStrikerIndex].name;
        if (onStrike) {
            sName += " *";
        } else {
            nsName += " *";
        }
        document.getElementById("S-name").innerHTML = sName;
        document.getElementById("NS-name").innerHTML = nsName;

        document.getElementById("S-runs").innerHTML = batters[strikerIndex].runs;
        document.getElementById("S-balls").innerHTML = batters[strikerIndex].balls;
        document.getElementById("S-fours").innerHTML = batters[strikerIndex].fours;
        document.getElementById("S-six").innerHTML = batters[strikerIndex].sixes;

        document.getElementById("NS-runs").innerHTML = batters[nonStrikerIndex].runs;
        document.getElementById("NS-balls").innerHTML = batters[nonStrikerIndex].balls;
        document.getElementById("NS-fours").innerHTML = batters[nonStrikerIndex].fours;
        document.getElementById("NS-six").innerHTML = batters[nonStrikerIndex].sixes;

        document.getElementById("B-runs").innerHTML = bowlers[currentBowlerIndex].runs;
        document.getElementById("B-overs").innerHTML = bowlers[currentBowlerIndex].overs;
        document.getElementById("B-wickets").innerHTML = bowlers[currentBowlerIndex].wickets;

        let strikerSR = 0;
        if (batters[strikerIndex].balls > 0) {
            strikerSR = (batters[strikerIndex].runs / batters[strikerIndex].balls) * 100;
        }
        document.getElementById("S-sr").innerText = strikerSR.toFixed(2);

        let nonStrikerSR = 0;
        if (batters[nonStrikerIndex].balls > 0) {
            nonStrikerSR = (batters[nonStrikerIndex].runs / batters[nonStrikerIndex].balls) * 100;
        }
        if (document.getElementById("NS-sr")) {
            document.getElementById("NS-sr").innerText = nonStrikerSR.toFixed(2);
        }

        let oversBowled = 0;
        if (typeof bowlers[currentBowlerIndex].overs === "string") {
            let parts = bowlers[currentBowlerIndex].overs.split(".");
            oversBowled = parseInt(parts[0]) + (parts[1] ? parseInt(parts[1]) / 6 : 0);
        } else {
            oversBowled = bowlers[currentBowlerIndex].overs;
        }
        let bowlerEconomy = 0;
        if (oversBowled > 0) {
            bowlerEconomy = bowlers[currentBowlerIndex].runs / oversBowled;
        }
        document.getElementById("B-economy").innerText = bowlerEconomy.toFixed(2);
    }
    document.getElementById("run0").onclick = () => { update(0); };
    document.getElementById("run1").onclick = () => { update(1); };
    document.getElementById("run2").onclick = () => { update(2); };
    document.getElementById("run3").onclick = () => { update(3); };
    document.getElementById("run4").onclick = () => { update(4); };
    document.getElementById("run6").onclick = () => { update(6); };
    document.getElementById("wicket").onclick = () => { update(7); };
    document.getElementById("wide").onclick = () => { update(8); };
    document.getElementById("noball").onclick = () => { update(9); };
    document.getElementById("byes").onclick = () => { update(10); };
    document.getElementById("leg-byes").onclick = () => { update(11); };
    updateDisplay()
}

if (document.body.id === "scorecard") {
    matchDetails = JSON.parse(localStorage.getItem('matchDetails'));
    const currentState = JSON.parse(localStorage.getItem('currentMatchState')) || {};
    function updateScorecard() {
        if (!matchDetails) {
            console.error("Match details not found in localStorage");
            return;
        }
        function calculateInningsSummary(battersList) {
            let totalRuns = 0;
            let totalBalls = 0;
            let wicketsFallen = 0;
            if(!battersList){
                return {totalRuns,totalBalls,wicketsFallen}
            }
            battersList.forEach(batter => {
                totalRuns += batter.runs;
                totalBalls += batter.balls;
                if (batter.status === 'out') {
                    wicketsFallen++;
                }
            });
            return {
                totalRuns: totalRuns,
                totalBalls: totalBalls,
                wicketsFallen: wicketsFallen
            };
        }

        let team1 = matchDetails.team1name;
        let team2 = matchDetails.team2name;
        let tossWinner = matchDetails.tosswinner;
        let tossDecision = matchDetails.tossdecision;
    
        let battingFirst, battingSecond;
        if (tossWinner === team1 && tossDecision === "Bat") {
            battingFirst = team1;
            battingSecond = team2;
        } else if (tossWinner === team1 && tossDecision === "Bowl") {
            battingFirst = team2;
            battingSecond = team1;
        } else if (tossWinner === team2 && tossDecision === "Bat") {
            battingFirst = team2;
            battingSecond = team1;
        } else {
            battingFirst = team1;
            battingSecond = team2;
        }

        let storedFirstBatters = JSON.parse(localStorage.getItem('firstInningsBatters')) || [];
        let storedFirstBowlers = JSON.parse(localStorage.getItem('firstInningsBowlers')) || [];
        let storedSecondBatters = JSON.parse(localStorage.getItem('secondInningsBatters')) || [];
        let storedSecondBowlers = JSON.parse(localStorage.getItem('secondInningsBowlers')) || [];

        let firstInningsBatters = [];
        let firstInningsBowlers = [];
        let secondInningsBatters = [];
        let secondInningsBowlers = [];

        if (currentState.innings === 1) {
            firstInningsBatters = storedFirstBatters.concat(currentState.batters || []);
            firstInningsBowlers = currentState.bowlers || [];
            secondInningsBatters = [];
            secondInningsBowlers = [];
        } else if (currentState.innings === 2) {
            firstInningsBatters = storedFirstBatters;
            firstInningsBowlers = storedFirstBowlers;
            secondInningsBatters = storedSecondBatters.concat(currentState.batters || []);
            secondInningsBowlers = currentState.bowlers || [];
        } else {
            // Match completed
            firstInningsBatters = storedFirstBatters;
            firstInningsBowlers = storedFirstBowlers;
            secondInningsBatters = storedSecondBatters;
            secondInningsBowlers = storedSecondBowlers;
        }

        let firstInningsSummary = calculateInningsSummary(firstInningsBatters);
        let secondInningsSummary = calculateInningsSummary(secondInningsBatters);

        let firstInningsTotalBalls = parseInt(localStorage.getItem('firstInningsTotalBalls')) || 0;
        let secondInningsTotalBalls = parseInt(localStorage.getItem('secondInningsTotalBalls')) || 0;

        // Update the score summaries
        document.getElementById("team1-summary").textContent = 
            `${battingFirst} ${firstInningsSummary.totalRuns}/${firstInningsSummary.wicketsFallen} (${Math.floor(firstInningsTotalBalls/6)}.${firstInningsTotalBalls%6})`;
        
        document.getElementById("team2-summary").textContent = 
            `${battingSecond} ${secondInningsSummary.totalRuns}/${secondInningsSummary.wicketsFallen} (${Math.floor(secondInningsTotalBalls/6)}.${secondInningsTotalBalls%6})`;

        // Helper function to populate the batters table
        function populateBattersTable(battersList, tableId) {
            const tableBody = document.getElementById(tableId);
            tableBody.innerHTML = ""; // Clear existing data
            if (!battersList) return;
            battersList.forEach(batter => {
                const row = tableBody.insertRow();
                row.insertCell().innerText = batter.name || "--";
                row.insertCell().innerText = batter.runs;
                row.insertCell().innerText = batter.balls;
                row.insertCell().innerText = batter.status;
                row.insertCell().innerText = batter.balls > 0 ? (batter.runs / batter.balls * 100).toFixed(2) : "0.00";
            });
        }

        function populateBowlersTable(bowlersList, tableId) {
            const tableBody = document.getElementById(tableId);
            tableBody.innerHTML = "";
            if (!bowlersList) return;
            bowlersList.forEach(bowler => {
                const row = tableBody.insertRow();
                row.insertCell().innerText = bowler.name || "--";
                row.insertCell().innerText = bowler.wickets;
                row.insertCell().innerText = bowler.runs;
                row.insertCell().innerText = bowler.overs;
                row.insertCell().innerText = bowler.maidens;
                
                let oversBowled = 0;
                if (typeof bowler.overs === "string") {
                    let parts = bowler.overs.split(".");
                    oversBowled = parseInt(parts[0]) + (parts[1] ? parseInt(parts[1]) / 6 : 0);
                } else {
                    oversBowled = bowler.overs;
                }
                row.insertCell().innerText = (oversBowled > 0) ? (bowler.runs / oversBowled).toFixed(2) : "0.00";
            });
        }

        populateBattersTable(firstInningsBatters, "batting-table-body-innings-1");
        populateBowlersTable(firstInningsBowlers, "bowling-table-body-innings-1");
        populateBattersTable(secondInningsBatters, "batting-table-body-innings-2");
        populateBowlersTable(secondInningsBowlers, "bowling-table-body-innings-2");
    }

    updateScorecard();
}

if (document.body.id === "summary") {
    const matchDetails = JSON.parse(localStorage.getItem("matchDetails"));
    const firstInningsBatters = JSON.parse(localStorage.getItem("firstInningsBatters")) || [];
    const secondInningsBatters = JSON.parse(localStorage.getItem("secondInningsBatters")) || [];
    const firstInningsBowlers = JSON.parse(localStorage.getItem("firstInningsBowlers")) || [];
    const secondInningsBowlers = JSON.parse(localStorage.getItem("secondInningsBowlers")) || [];

    function getInningsSummary(batters) {
        let runs = 0, wickets = 0, balls = 0;
        batters.forEach(b => {
            runs += b.runs;
            balls += b.balls;
            if (b.status === "out") wickets++;
        });
        return { runs, wickets, balls };
    }

    const first = getInningsSummary(firstInningsBatters);
    const second = getInningsSummary(secondInningsBatters);

    const firstInningsTotalBalls = parseInt(localStorage.getItem('firstInningsTotalBalls')) || 0;
    const secondInningsTotalBalls = parseInt(localStorage.getItem('secondInningsTotalBalls')) || 0;
    const totalBalls = 12;
    const ballsLeft = Math.max(0, totalBalls - secondInningsTotalBalls);

    let team1 = matchDetails.team1name;
    let team2 = matchDetails.team2name;
    let tossWinner = matchDetails.tosswinner;
    let tossDecision = matchDetails.tossdecision;

    let battingFirst, battingSecond;
    if (tossWinner === team1 && tossDecision === "Bat") {
        battingFirst = team1;
        battingSecond = team2;
    } else if (tossWinner === team1 && tossDecision === "Bowl") {
        battingFirst = team2;
        battingSecond = team1;
    } else if (tossWinner === team2 && tossDecision === "Bat") {
        battingFirst = team2;
        battingSecond = team1;
    } else {
        battingFirst = team1;
        battingSecond = team2;
    }

    let resultMsg = "";
    let scorelineMsg = `${battingFirst}: ${first.runs}/${first.wickets} (${Math.floor(firstInningsTotalBalls / 6)}.${firstInningsTotalBalls % 6} overs) | ${battingSecond}: ${second.runs}/${second.wickets} (${Math.floor(secondInningsTotalBalls / 6)}.${secondInningsTotalBalls % 6} overs)`;

    if (second.runs > first.runs) {
        let wicketsLeft = 2 - second.wickets;
        resultMsg = `${battingSecond} wins by ${wicketsLeft} wicket${wicketsLeft !== 1 ? "s" : ""} (${ballsLeft} ball${ballsLeft !== 1 ? "s" : ""} left)!`;
    } else if (second.runs < first.runs) {
        let runsMargin = first.runs - second.runs;
        resultMsg = `${battingFirst} wins by ${runsMargin} run${runsMargin !== 1 ? "s" : ""}!`;
    } else {
        resultMsg = "Match Tied!";
    }

    // Calculate best batter
    let bestBatter = null;
    firstInningsBatters.concat(secondInningsBatters).forEach(b => {
        if (!bestBatter || b.runs > bestBatter.runs) {
            bestBatter = b;
        }
    });

    // Calculate best bowler
    let bestBowler = null;
    firstInningsBowlers.concat(secondInningsBowlers).forEach(b => {
        if (!bestBowler || b.wickets > bestBowler.wickets || (b.wickets === bestBowler.wickets && b.runs < bestBowler.runs)) {
            bestBowler = b;
        }
    });

    document.getElementById("result").innerText = resultMsg;
    document.getElementById("scoreline").innerText = scorelineMsg;

    // Populate new elements
    document.getElementById("team1-name").innerText = battingFirst;
    document.getElementById("team2-name").innerText = battingSecond;
    document.getElementById("team1-badge").innerText = battingFirst.charAt(0).toUpperCase();
    document.getElementById("team2-badge").innerText = battingSecond.charAt(0).toUpperCase();
    
    document.getElementById("team1-score").innerText = `${first.runs}/${first.wickets}`;
    document.getElementById("team2-score").innerText = `${second.runs}/${second.wickets}`;
    
    document.getElementById("team1-overs").innerText = `${Math.floor(firstInningsTotalBalls / 6)}.${firstInningsTotalBalls % 6} Overs`;
    document.getElementById("team2-overs").innerText = `${Math.floor(secondInningsTotalBalls / 6)}.${secondInningsTotalBalls % 6} Overs`;

    if (bestBatter && bestBatter.name) {
        document.getElementById("best-batter-name").innerText = bestBatter.name;
        document.getElementById("best-batter-stats").innerText = `${bestBatter.runs} Runs (${bestBatter.balls} Balls)`;
    } else {
        document.getElementById("best-batter-name").innerText = "--";
        document.getElementById("best-batter-stats").innerText = "0 runs (0 balls)";
    }
    
    if (bestBowler && bestBowler.name) {
        document.getElementById("best-bowler-name").innerText = bestBowler.name;
        document.getElementById("best-bowler-stats").innerText = `${bestBowler.wickets} Wkts (${bestBowler.runs} Runs)`;
    } else {
        document.getElementById("best-bowler-name").innerText = "--";
        document.getElementById("best-bowler-stats").innerText = "0 wkts (0 runs)";
    }

    document.getElementById("reset-btn").onclick = () => {
        localStorage.clear();
        window.location.href = "setup.html";
    };
}