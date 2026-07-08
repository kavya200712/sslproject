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
let allBatters = [];
let allBowlers = [];
let bowlers = [];
let batters = [];
let matchStarted = false;
if (document.body.id === "setup") {
    document.getElementById("form").addEventListener("submit", (event) => {
        event.preventDefault();
        localStorage.removeItem('allBatters');
        localStorage.removeItem('allBowlers');
        localStorage.removeItem('batters');
        localStorage.removeItem('bowlers');
        localStorage.removeItem('matchDetails');
        const team1name = document.getElementById("team1").value;
        const team2name = document.getElementById("team2").value;
        const tosswinner = document.getElementById("Tosswinner").value;
        const tossdecision = document.getElementById("Tossdecision").value;
        if (!team1name || !team2name || !tosswinner || !tossdecision){
            alert("please fill all the fields");
        }
        matchDetails = { team1name, team2name, tosswinner, tossdecision, overs: 2 };
        localStorage.setItem('matchDetails', JSON.stringify(matchDetails));
        window.location.href = 'live.html';
    });
}

if (document.body.id === "live") {
    matchDetails = JSON.parse(localStorage.getItem('matchDetails'));

    function startInnings() {
        if (!matchStarted) {
            if (!localStorage.getItem('batters')) {
                 strikeBatterName = prompt("Enter Strike Batsman name");
                 nonStrikeBatterName = prompt("Enter Non-Strike Batsman name");
                 bowlerName = prompt("Enter Bowler name");
            }
        }

        let batters = [
            { name: strikeBatterName, runs: 0, balls: 0, fours: 0, sixes: 0, status: "not out" },
            { name: nonStrikeBatterName, runs: 0, balls: 0, fours: 0, sixes: 0, status: "not out" }
        ];
        let bowlers = [
            { name: bowlerName, overs: 0, maidens: 0, runs: 0, wickets: 0 }
        ];

        localStorage.setItem('batters', JSON.stringify(batters));
        localStorage.setItem('bowlers', JSON.stringify(bowlers));
        localStorage.setItem('allBattersInInnings', JSON.stringify(batters));
        localStorage.setItem('strikerIndex', strikerIndex);
        localStorage.setItem('nonStrikerIndex', nonStrikerIndex);
        localStorage.setItem('currentBowlerIndex', currentBowlerIndex);
        localStorage.setItem('totalBalls', totalBalls);
        localStorage.setItem('innings', innings);
        localStorage.setItem('onStrike', onStrike);

        document.getElementById("S-name").innerHTML = strikeBatterName;
        document.getElementById("NS-name").innerHTML = nonStrikeBatterName;
        document.getElementById("B-name").innerHTML = bowlerName;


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
                team1Score = batters[0].runs + batters[1].runs;
                localStorage.setItem('team1Score', team1Score);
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
                matchStarted=false;
                startInnings();
                updateDisplay();

            } else {
                let batters = JSON.parse(localStorage.getItem('batters')) || [];
                team2Score = batters[0].runs + batters[1].runs;
                localStorage.setItem('team2Score', team2Score);
                allBatters.push(...batters);
                localStorage.setItem('allBatters', JSON.stringify(allBatters));
                allBowlers.push(...JSON.parse(localStorage.getItem('bowlers')));
                localStorage.setItem('allBowlers', JSON.stringify(allBowlers));
                alert("Match Completed!");
                window.location.href = "scorecard.html";
            }
            return;
        }

        let batters = JSON.parse(localStorage.getItem('batters')) || [];
        let bowlers = JSON.parse(localStorage.getItem('bowlers')) || [];
        let currentStrikerIndex = onStrike ? strikerIndex : nonStrikerIndex;
        let currentStriker = batters[currentStrikerIndex];
        if (n === 1 || n === 3) {
            onStrike = !onStrike;
            localStorage.setItem('onStrike', onStrike);
        }
        if (n === 7) {
            currentStriker.runs += 0;
        } else {
            currentStriker.runs += n;
        }
        currentStriker.balls += 1;
        if (n === 4) currentStriker.fours += 1;
        if (n === 6) currentStriker.sixes += 1;
        let bowler = bowlers[currentBowlerIndex];
        bowler.runs += n === 7 ? 0 : n;
        totalBalls++;
        localStorage.setItem('totalBalls', totalBalls);
        bowler.overs = Math.floor(totalBalls / 6) + "." + (totalBalls % 6);

        if (n === 7) {
            currentStriker.status = "out";
            allBatters.push({ ...currentStriker });
            bowler.wickets += 1;
            let newBatsmanName = prompt("Enter new batsman name");
            batters[currentStrikerIndex] = {
                name: newBatsmanName,
                runs: 0,
                balls: 0,
                fours: 0,
                sixes: 0,
                status: "not out"
            };
            if (onStrike) {
                document.getElementById("S-name").innerHTML = newBatsmanName;
            } else {
                document.getElementById("NS-name").innerHTML = newBatsmanName;
            }
        }
        localStorage.setItem('batters', JSON.stringify(batters));
        localStorage.setItem('bowlers', JSON.stringify(bowlers));
        localStorage.setItem('allBatters', JSON.stringify(allBatters));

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
            let newBowlerName = prompt("Enter new Bowler name");
            bowler = {
                name: newBowlerName,
                overs: 0,
                maidens: 0,
                runs: 0,
                wickets: 0
            };
            bowlers.push(bowler);
            currentBowlerIndex = bowlers.length - 1;
            localStorage.setItem('bowlers', JSON.stringify(bowlers));
            document.getElementById("B-name").innerHTML = newBowlerName;
        }
        updateDisplay()
    }
    function updateDisplay() {
        let teamBatting, teamBowling, scoreString;
        let batters = JSON.parse(localStorage.getItem('batters'));
        let bowlers = JSON.parse(localStorage.getItem('bowlers'));
        let totalRuns = batters[0].runs + batters[1].runs;
        let wicketsFallen = allBatters.filter(batter => batter.status === 'out').length;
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
            scoreString = `${battingFirst}(${totalRunlet strikerIndex = 0;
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
                let allBatters = [];
                let allBowlers = [];
                let bowlers = [];
                let batters = [];
                let matchStarted = false;
                if (document.body.id === "setup") {
                    document.getElementById("form").addEventListener("submit", (event) => {
                        event.preventDefault();
                        localStorage.removeItem('allBatters');
                        localStorage.removeItem('allBowlers');
                        localStorage.removeItem('batters');
                        localStorage.removeItem('bowlers');
                        localStorage.removeItem('matchDetails');
                        const team1name = document.getElementById("team1").value;
                        const team2name = document.getElementById("team2").value;
                        const tosswinner = document.getElementById("Tosswinner").value;
                        const tossdecision = document.getElementById("Tossdecision").value;
                        if (!team1name || !team2name || !tosswinner || !tossdecision){
                            alert("please fill all the fields");
                        }
                        matchDetails = { team1name, team2name, tosswinner, tossdecision, overs: 2 };
                        localStorage.setItem('matchDetails', JSON.stringify(matchDetails));
                        window.location.href = 'live.html';
                    });
                }
                
                if (document.body.id === "live") {
                    matchDetails = JSON.parse(localStorage.getItem('matchDetails'));
                
                    function startInnings() {
                        if (!matchStarted) {
                            if (!localStorage.getItem('batters')) {
                                 strikeBatterName = prompt("Enter Strike Batsman name");
                                 nonStrikeBatterName = prompt("Enter Non-Strike Batsman name");
                                 bowlerName = prompt("Enter Bowler name");
                            }
                        }
                
                        let batters = [
                            { name: strikeBatterName, runs: 0, balls: 0, fours: 0, sixes: 0, status: "not out" },
                            { name: nonStrikeBatterName, runs: 0, balls: 0, fours: 0, sixes: 0, status: "not out" }
                        ];
                        let bowlers = [
                            { name: bowlerName, overs: 0, maidens: 0, runs: 0, wickets: 0 }
                        ];
                
                        localStorage.setItem('batters', JSON.stringify(batters));
                        localStorage.setItem('bowlers', JSON.stringify(bowlers));
                        localStorage.setItem('allBattersInInnings', JSON.stringify(batters));
                        localStorage.setItem('strikerIndex', strikerIndex);
                        localStorage.setItem('nonStrikerIndex', nonStrikerIndex);
                        localStorage.setItem('currentBowlerIndex', currentBowlerIndex);
                        localStorage.setItem('totalBalls', totalBalls);
                        localStorage.setItem('innings', innings);
                        localStorage.setItem('onStrike', onStrike);
                
                        document.getElementById("S-name").innerHTML = strikeBatterName;
                        document.getElementById("NS-name").innerHTML = nonStrikeBatterName;
                        document.getElementById("B-name").innerHTML = bowlerName;
                
                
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
                                team1Score = batters[0].runs + batters[1].runs;
                                localStorage.setItem('team1Score', team1Score);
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
                                matchStarted=false;
                                startInnings();
                                updateDisplay();
                
                            } else {
                                let batters = JSON.parse(localStorage.getItem('batters')) || [];
                                team2Score = batters[0].runs + batters[1].runs;
                                localStorage.setItem('team2Score', team2Score);
                                allBatters.push(...batters);
                                localStorage.setItem('allBatters', JSON.stringify(allBatters));
                                allBowlers.push(...JSON.parse(localStorage.getItem('bowlers')));
                                localStorage.setItem('allBowlers', JSON.stringify(allBowlers));
                                alert("Match Completed!");
                                window.location.href = "scorecard.html";
                            }
                            return;
                        }
                
                        let batters = JSON.parse(localStorage.getItem('batters')) || [];
                        let bowlers = JSON.parse(localStorage.getItem('bowlers')) || [];
                        let currentStrikerIndex = onStrike ? strikerIndex : nonStrikerIndex;
                        let currentStriker = batters[currentStrikerIndex];
                        if (n === 1 || n === 3) {
                            onStrike = !onStrike;
                            localStorage.setItem('onStrike', onStrike);
                        }
                        if (n === 7) {
                            currentStriker.runs += 0;
                        } else {
                            currentStriker.runs += n;
                        }
                        currentStriker.balls += 1;
                        if (n === 4) currentStriker.fours += 1;
                        if (n === 6) currentStriker.sixes += 1;
                        let bowler = bowlers[currentBowlerIndex];
                        bowler.runs += n === 7 ? 0 : n;
                        totalBalls++;
                        localStorage.setItem('totalBalls', totalBalls);
                        bowler.overs = Math.floor(totalBalls / 6) + "." + (totalBalls % 6);
                
                        if (n === 7) {
                            currentStriker.status = "out";
                            allBatters.push({ ...currentStriker });
                            bowler.wickets += 1;
                            let newBatsmanName = prompt("Enter new batsman name");
                            batters[currentStrikerIndex] = {
                                name: newBatsmanName,
                                runs: 0,
                                balls: 0,
                                fours: 0,
                                sixes: 0,
                                status: "not out"
                            };
                            if (onStrike) {
                                document.getElementById("S-name").innerHTML = newBatsmanName;
                            } else {
                                document.getElementById("NS-name").innerHTML = newBatsmanName;
                            }
                        }
                        localStorage.setItem('batters', JSON.stringify(batters));
                        localStorage.setItem('bowlers', JSON.stringify(bowlers));
                        localStorage.setItem('allBatters', JSON.stringify(allBatters));
                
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
                            let newBowlerName = prompt("Enter new Bowler name");
                            bowler = {
                                name: newBowlerName,
                                overs: 0,
                                maidens: 0,
                                runs: 0,
                                wickets: 0
                            };
                            bowlers.push(bowler);
                            currentBowlerIndex = bowlers.length - 1;
                            localStorage.setItem('bowlers', JSON.stringify(bowlers));
                            document.getElementById("B-name").innerHTML = newBowlerName;
                        }
                        updateDisplay()
                    }
                    function updateDisplay() {
                        let teamBatting, teamBowling, scoreString;
                        let batters = JSON.parse(localStorage.getItem('batters'));
                        let bowlers = JSON.parse(localStorage.getItem('bowlers'));
                        let totalRuns = batters[0].runs + batters[1].runs;
                        let wicketsFallen = allBatters.filter(batter => batter.status === 'out').length;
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
                            let team2Runs = totalRuns;
                            scoreString = `${battingSecond}(${totalRuns}/${wicketsFallen}) in ${Math.floor(totalBalls / 6)}.${totalBalls % 6} overs vs ${battingFirst}(${team1Score}/${allBatters.filter(b => b.status === 'out' && b.balls > 0).length})`;
                            document.querySelector('h1').textContent = scoreString;
                        }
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
                    updateDisplay()
                }
                
                if (document.body.id === "scorecard") {
                    matchDetails = JSON.parse(localStorage.getItem('matchDetails'));
                    const allBatters = JSON.parse(localStorage.getItem('allBatters')) || [];
                    const allBowlers = JSON.parse(localStorage.getItem('allBowlers')) || [];
                    const currentState = JSON.parse(localStorage.getItem('currentMatchState')) || {};
                
                    function updateScorecard() {
                        if (!matchDetails) {
                            console.error("Match details not found");
                            return;
                        }
                
                        // Determine which team is batting first based on toss
                        let team1 = matchDetails.team1name;
                        let team2 = matchDetails.team2name;
                        let tossWinner = matchDetails.tosswinner;
                        let tossDecision = matchDetails.tossdecision;
                
                        let battingFirst, bowlingFirst;
                        if (tossWinner === team1) {
                            battingFirst = tossDecision === "Bat" ? team1 : team2;
                            bowlingFirst = tossDecision === "Bat" ? team2 : team1;
                        } else {
                            battingFirst = tossDecision === "Bat" ? team2 : team1;
                            bowlingFirst = tossDecision === "Bat" ? team1 : team2;
                        }
                
                        // Get data for both innings
                        let firstInningsData, secondInningsData;
                
                        if (currentState.innings === 1) {
                            // Match in first innings
                            firstInningsData = {
                                batters: currentState.batters,
                                bowlers: currentState.bowlers,
                                totalRuns: currentState.batters.reduce((sum, b) => sum + b.runs, 0),
                                totalBalls: currentState.totalBalls,
                                wickets: currentState.batters.filter(b => b.status === 'out').length
                            };
                            
                            secondInningsData = {
                                batters: [],
                                bowlers: [],
                                totalRuns: 0,
                                totalBalls: 0,
                                wickets: 0
                            };
                        } else if (currentState.innings === 2) {
                            // Match in second innings
                            firstInningsData = {
                                batters: allBatters.slice(0, 2), // First 2 batters from first innings
                                bowlers: allBowlers.slice(0, Math.ceil(allBowlers.length / 2)),
                                totalRuns: currentState.team1Score,
                                totalBalls: 12, // 2 overs = 12 balls
                                wickets: allBatters.slice(0, 2).filter(b => b.status === 'out').length
                            };
                            
                            secondInningsData = {
                                batters: currentState.batters,
                                bowlers: currentState.bowlers,
                                totalRuns: currentState.batters.reduce((sum, b) => sum + b.runs, 0),
                                totalBalls: currentState.totalBalls,
                                wickets: currentState.batters.filter(b => b.status === 'out').length
                            };
                        } else {
                            // Match completed
                            firstInningsData = {
                                batters: allBatters.slice(0, 2),
                                bowlers: allBowlers.slice(0, Math.ceil(allBowlers.length / 2)),
                                totalRuns: currentState.team1Score,
                                totalBalls: 12,
                                wickets: allBatters.slice(0, 2).filter(b => b.status === 'out').length
                            };
                            
                            secondInningsData = {
                                batters: allBatters.slice(2),
                                bowlers: allBowlers.slice(Math.ceil(allBowlers.length / 2)),
                                totalRuns: currentState.team2Score,
                                totalBalls: currentState.totalBalls,
                                wickets: allBatters.slice(2).filter(b => b.status === 'out').length
                            };
                        }
                
                        // Update the score summaries
                        document.getElementById("team1-summary").textContent = 
                            `${battingFirst} ${firstInningsData.totalRuns}/${firstInningsData.wickets} (${Math.floor(firstInningsData.totalBalls/6)}.${firstInningsData.totalBalls%6})`;
                        
                        document.getElementById("team2-summary").textContent = 
                            `${bowlingFirst} ${secondInningsData.totalRuns}/${secondInningsData.wickets} (${Math.floor(secondInningsData.totalBalls/6)}.${secondInningsData.totalBalls%6})`;
                
                        // Helper functions to populate tables
                        function populateTable(data, tableId, isBatting) {
                            const tableBody = document.getElementById(tableId);
                            tableBody.innerHTML = "";
                            
                            if (isBatting) {
                                data.batters.forEach(batter => {
                                    const row = tableBody.insertRow();
                                    row.insertCell().textContent = batter.name;
                                    row.insertCell().textContent = batter.runs;
                                    row.insertCell().textContent = batter.balls;
                                    row.insertCell().textContent = batter.status;
                                    row.insertCell().textContent = batter.balls > 0 
                                        ? (batter.runs / batter.balls * 100).toFixed(2)
                                        : "0.00";
                                });
                            } else {
                                data.bowlers.forEach(bowler => {
                                    const row = tableBody.insertRow();
                                    row.insertCell().textContent = bowler.name;
                                    row.insertCell().textContent = bowler.wickets;
                                    row.insertCell().textContent = bowler.runs;
                                    row.insertCell().textContent = bowler.overs;
                                    row.insertCell().textContent = bowler.maidens;
                                    row.insertCell().textContent = bowler.overs > 0 
                                        ? (bowler.runs / parseFloat(bowler.overs)).toFixed(2)
                                        : "0.00";
                                });
                            }
                        }
                
                        // Populate all tables
                        populateTable(firstInningsData, "batting-table-body-innings-1", true);
                        populateTable({
                            batters: [],
                            bowlers: firstInningsData.bowlers
                        }, "bowling-table-body-innings-1", false);
                        
                        populateTable(secondInningsData, "batting-table-body-innings-2", true);
                        populateTable({
                            batters: [],
                            bowlers: secondInningsData.bowlers
                        }, "bowling-table-body-innings-2", false);
                    }
                
                    updateScorecard();
                }
                
                if (document.body.id === "summary") {
                    const matchDetails = JSON.parse(localStorage.getItem("matchDetails"));
                    const allBatters = JSON.parse(localStorage.getItem("allBatters")) || [];
                    const innings = 2;
                
                    const firstInningsBatters = allBatters.slice(0, 2);
                    const secondInningsBatters = allBatters.slice(2, 4);
                    const allBowlers = JSON.parse(localStorage.getItem('allBowlers')) || [];
                    const firstInningsBowlers = allBowlers.slice(0, allBowlers.length / 2);
                    const secondInningsBowlers = allBowlers.slice(allBowlers.length/2, allBowlers.length);
                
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
                
                    const totalBalls = 12;
                    const ballsLeft = totalBalls - second.balls;
                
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
                    let scorelineMsg = `${battingFirst}: ${first.runs}/${first.wickets} (2.0 overs) | ${battingSecond}: ${second.runs}/${second.wickets} (${Math.floor(second.balls / 6)}.${second.balls % 6} overs)`;
                
                    if (second.runs > first.runs) {
                        let wicketsLeft = 2 - second.wickets;
                        resultMsg = `${battingSecond} wins by ${wicketsLeft} wicket${wicketsLeft !== 1 ? "s" : ""} (${ballsLeft} ball${ballsLeft !== 1 ? "s" : ""} left)!`;
                    } else if (second.runs < first.runs) {
                        let runsMargin = first.runs - second.runs;
                        resultMsg = `${battingFirst} wins by ${runsMargin} run${runsMargin !== 1 ? "s" : ""}!`;
                    } else {
                        resultMsg = "Match Tied!";
                    }
                
                    document.getElementById("result").innerText = resultMsg;
                    document.getElementById("scoreline").innerText = scorelineMsg;
                
                    document.getElementById("reset-btn").onclick = () => {
                        localStorage.clear();
                        window.location.href = "setup.html";
                    };
                }s}/${wicketsFallen}) in ${Math.floor(totalBalls / 6)}.${totalBalls % 6} overs vs ${battingSecond}`;
            document.querySelector('h1').textContent = scoreString;
        } else {
            let team2Runs = totalRuns;
            scoreString = `${battingSecond}(${totalRuns}/${wicketsFallen}) in ${Math.floor(totalBalls / 6)}.${totalBalls % 6} overs vs ${battingFirst}(${team1Score}/${allBatters.filter(b => b.status === 'out' && b.balls > 0).length})`;
            document.querySelector('h1').textContent = scoreString;
        }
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
    updateDisplay()
}

if (document.body.id === "scorecard") {
    matchDetails = JSON.parse(localStorage.getItem('matchDetails'));
    const allBatters = JSON.parse(localStorage.getItem('allBatters')) || [];
    const allBowlers = JSON.parse(localStorage.getItem('allBowlers')) || [];
    const currentState = JSON.parse(localStorage.getItem('currentMatchState')) || {};
    function updateScorecard() {
        if (!matchDetails) {
            console.error("Match details not found in localStorage");
            return;
        }
        if (!allBatters || !allBowlers) {
            console.error("Batters or bowlers data not found in localStorage");
            return;
        }
        function calculateInningsSummary(batters) {
            let totalRuns = 0;
            let totalBalls = 0;
            let wicketsFallen = 0;
            if(!batters){
                return {totalRuns,totalBalls,wicketsFallen}
            }
            batters.forEach(batter => {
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

        function getTeamName(team) {
            return team === 'team1' ? matchDetails.team1name : matchDetails.team2name;
        }
        let firstInningsBatters = allBatters.slice(0, allBatters.length / 2);
        let firstInningsBowlers = allBowlers.slice(0, allBowlers.length / 2);
        let secondInningsBatters = allBatters.slice(allBatters.length / 2, allBatters.length);
        let secondInningsBowlers = allBowlers.slice(allBowlers.length / 2);

        let firstInningsSummary = calculateInningsSummary(firstInningsBatters);
        let secondInningsSummary = calculateInningsSummary(secondInningsBatters);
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
        let firstInningsData, secondInningsData;

        if (currentState.innings === 1) {
            // Match in first innings
            firstInningsData = {
                batters: currentState.batters,
                bowlers: currentState.bowlers,
                totalRuns: currentState.batters.reduce((sum, b) => sum + b.runs, 0),
                totalBalls: currentState.totalBalls,
                wickets: currentState.batters.filter(b => b.status === 'out').length
            };
            
            secondInningsData = {
                batters: [],
                bowlers: [],
                totalRuns: 0,
                totalBalls: 0,
                wickets: 0
            };
        } else if (currentState.innings === 2) {
            // Match in second innings
            firstInningsData = {
                batters: allBatters.slice(0, 2), // First 2 batters from first innings
                bowlers: allBowlers.slice(0, Math.ceil(allBowlers.length / 2)),
                totalRuns: currentState.team1Score,
                totalBalls: 12, // 2 overs = 12 balls
                wickets: allBatters.slice(0, 2).filter(b => b.status === 'out').length
            };
            
            secondInningsData = {
                batters: currentState.batters,
                bowlers: currentState.bowlers,
                totalRuns: currentState.batters.reduce((sum, b) => sum + b.runs, 0),
                totalBalls: currentState.totalBalls,
                wickets: currentState.batters.filter(b => b.status === 'out').length
            };
        } else {
            // Match completed
            firstInningsData = {
                batters: allBatters.slice(0, 2),
                bowlers: allBowlers.slice(0, Math.ceil(allBowlers.length / 2)),
                totalRuns: currentState.team1Score,
                totalBalls: 12,
                wickets: allBatters.slice(0, 2).filter(b => b.status === 'out').length
            };
            
            secondInningsData = {
                batters: allBatters.slice(2),
                bowlers: allBowlers.slice(Math.ceil(allBowlers.length / 2)),
                totalRuns: currentState.team2Score,
                totalBalls: currentState.totalBalls,
                wickets: allBatters.slice(2).filter(b => b.status === 'out').length
            };
        }

        // Update the score summaries
        document.getElementById("team1-summary").textContent = 
            `${battingFirst} ${firstInningsData.totalRuns}/${firstInningsData.wickets} (${Math.floor(firstInningsData.totalBalls/6)}.${firstInningsData.totalBalls%6})`;
        
        document.getElementById("team2-summary").textContent = 
            `${bowlingFirst} ${secondInningsData.totalRuns}/${secondInningsData.wickets} (${Math.floor(secondInningsData.totalBalls/6)}.${secondInningsData.totalBalls%6})`;

        function populateBowlersTable(allBowlers, tableId) {
            const tableBody = document.getElementById(tableId);
            tableBody.innerHTML = "";
             if(!allBowlers){
                return
            }
            allBowlers.forEach(bowler => {
                const row = tableBody.insertRow();
                row.insertCell().innerText = bowler.name;
                row.insertCell().innerText = bowler.wickets;
                row.insertCell().innerText = bowler.runs;
                row.insertCell().innerText = bowler.overs;
                row.insertCell().innerText = bowler.maidens;
                row.insertCell().innerText = (bowler.overs > 0) ? (bowler.runs / bowler.overs).toFixed(2) : "0.00";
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
    const allBatters = JSON.parse(localStorage.getItem("allBatters")) || [];
    const innings = 2;

    const firstInningsBatters = allBatters.slice(0, 2);
    const secondInningsBatters = allBatters.slice(2, 4);
    const allBowlers = JSON.parse(localStorage.getItem('allBowlers')) || [];
    const firstInningsBowlers = allBowlers.slice(0, allBowlers.length / 2);
    const secondInningsBowlers = allBowlers.slice(allBowlers.length/2, allBowlers.length);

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

    const totalBalls = 12;
    const ballsLeft = totalBalls - second.balls;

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
    let scorelineMsg = `${battingFirst}: ${first.runs}/${first.wickets} (2.0 overs) | ${battingSecond}: ${second.runs}/${second.wickets} (${Math.floor(second.balls / 6)}.${second.balls % 6} overs)`;

    if (second.runs > first.runs) {
        let wicketsLeft = 2 - second.wickets;
        resultMsg = `${battingSecond} wins by ${wicketsLeft} wicket${wicketsLeft !== 1 ? "s" : ""} (${ballsLeft} ball${ballsLeft !== 1 ? "s" : ""} left)!`;
    } else if (second.runs < first.runs) {
        let runsMargin = first.runs - second.runs;
        resultMsg = `${battingFirst} wins by ${runsMargin} run${runsMargin !== 1 ? "s" : ""}!`;
    } else {
        resultMsg = "Match Tied!";
    }

    document.getElementById("result").innerText = resultMsg;
    document.getElementById("scoreline").innerText = scorelineMsg;

    document.getElementById("reset-btn").onclick = () => {
        localStorage.clear();
        window.location.href = "setup.html";
    };
}