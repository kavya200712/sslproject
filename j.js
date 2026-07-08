let strikerIndex = 0;
let nonStrikerIndex = 1;
let currentBowlerIndex = 0;
let totalBalls = 0;
let onStrike = true;
let innings = 1; // Current innings (1 or 2)
let team1Score = 0; // Total runs in first innings
let matchDetails; // Setup page details
let allBatters = []; // All batters in both innings
let allBowlers = []; // All bowlers in both innings

// Cumulative batters in current innings (includes all who have batted)
let allBattersInInnings = [];

if (document.body.id === "setup") {
    const form = document.getElementById("form");

    function getInitialPlayerNames() {
        let strikeBatterName = prompt("Enter Strike Batsman name");
        let nonStrikeBatterName = prompt("Enter Non-Strike Batsman name");
        let bowlerName = prompt("Enter Bowler name");

        // Store each value in localStorage
        localStorage.setItem("strikeBatterName", strikeBatterName);
        localStorage.setItem("nonStrikeBatterName", nonStrikeBatterName);
        localStorage.setItem("bowlerName", bowlerName);
    }

    form.addEventListener("submit", (event) => {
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
        matchDetails = { team1name, team2name, tosswinner, tossdecision, overs: 2 };
        localStorage.setItem("matchDetails", JSON.stringify(matchDetails));

        // Get initial player names BEFORE navigating
        getInitialPlayerNames();

        window.location.href = "live.html";
    });
}

if (document.body.id === "live") {
    matchDetails = JSON.parse(localStorage.getItem("matchDetails"));

    function startInnings() {
        let strikeBatterName, nonStrikeBatterName, bowlerName;

        if (innings === 1) {
            strikeBatterName = localStorage.getItem("strikeBatterName");
            nonStrikeBatterName = localStorage.getItem("nonStrikeBatterName");
            bowlerName = localStorage.getItem("bowlerName");
        } else {
            // Prompt for new player names for the second innings
            strikeBatterName = prompt("Enter Strike Batsman name for Innings 2");
            nonStrikeBatterName = prompt("Enter Non-Strike Batsman name for Innings 2");
            bowlerName = prompt("Enter Bowler name for Innings 2");
            localStorage.setItem("strikeBatterName", strikeBatterName);
            localStorage.setItem("nonStrikeBatterName", nonStrikeBatterName);
            localStorage.setItem("bowlerName", bowlerName);
        }

        let batters = [];
        if (innings === 1) {
            if (localStorage.getItem('batters')) {
                batters = JSON.parse(localStorage.getItem('batters'));
            }
            else {
                batters = [
                    {
                        name: strikeBatterName,
                        runs: 0,
                        balls: 0,
                        fours: 0,
                        sixes: 0,
                        status: "not out",
                    },
                    {
                        name: nonStrikeBatterName,
                        runs: 0,
                        balls: 0,
                        fours: 0,
                        sixes: 0,
                        status: "not out",
                    },
                ];
            }
        }
        else {
            batters = [
                {
                    name: strikeBatterName,
                    runs: 0,
                    balls: 0,
                    fours: 0,
                    sixes: 0,
                    status: "not out",
                },
                {
                    name: nonStrikeBatterName,
                    runs: 0,
                    balls: 0,
                    fours: 0,
                    sixes: 0,
                    status: "not out",
                },
            ];
        }


        let bowlers = [];
        if (innings === 1) {
            if (localStorage.getItem('bowlers')) {
                bowlers = JSON.parse(localStorage.getItem('bowlers'));
            }
            else {
                bowlers = [
                    {
                        name: bowlerName,
                        overs: 0,
                        maidens: 0,
                        runs: 0,
                        wickets: 0,
                    },
                ];
            }
        }
        else {
            bowlers = [
                {
                    name: bowlerName,
                    overs: 0,
                    maidens: 0,
                    runs: 0,
                    wickets: 0,
                },
            ];
        }


        allBattersInInnings = [...batters]; // Initialize cumulative batters for innings
        if (innings === 1) {
            localStorage.setItem("batters", JSON.stringify(batters));
            localStorage.setItem("bowlers", JSON.stringify(bowlers));
        }
        else {
            localStorage.setItem("batters", JSON.stringify(batters));
            localStorage.setItem("bowlers", JSON.stringify(bowlers));
        }


        document.getElementById("S-name").innerHTML = batters[strikerIndex].name;
        document.getElementById("NS-name").innerHTML = batters[nonStrikerIndex].name;
        document.getElementById("B-name").innerHTML = bowlers[currentBowlerIndex].name;

        strikerIndex = 0;
        nonStrikerIndex = 1;
        currentBowlerIndex = 0;
        totalBalls = 0;
        onStrike = true;
    }

    startInnings();
    updateDisplay();

    function update(n) {
        if (totalBalls >= 12) {
            if (innings === 1) {
                innings = 2;
                localStorage.setItem('innings', innings);
                team1Score = allBattersInInnings.reduce((sum, b) => sum + b.runs, 0);
                localStorage.setItem('team1Score', team1Score);
                allBatters.push(...allBattersInInnings);
                allBowlers.push(...JSON.parse(localStorage.getItem('bowlers')));
                localStorage.setItem('allBatters', JSON.stringify(allBatters));
                localStorage.setItem('allBowlers', JSON.stringify(allBowlers));
                alert("Innings 1 Completed!  Starting Innings 2...");
                localStorage.removeItem('batters');
                localStorage.removeItem('bowlers');
                startInnings(); // Start the second innings
                updateDisplay();
                return;

            }
            else {
                // Match Completed
                allBatters.push(...allBattersInInnings); // Store batters from second innings
                allBowlers.push(...JSON.parse(localStorage.getItem('bowlers')));
                localStorage.setItem('allBatters', JSON.stringify(allBatters))
                localStorage.setItem('allBowlers', JSON.stringify(allBowlers))
                alert("Match Completed!");
                window.location.href = "scorecard.html";
                return;
            }
        }


        let batters = JSON.parse(localStorage.getItem('batters')) || [];
        let bowlers = JSON.parse(localStorage.getItem('bowlers')) || [];

        let currentStrikerIndex = onStrike ? strikerIndex : nonStrikerIndex;
        let currentStriker = batters[currentStrikerIndex];
        if (n === 1 || n === 3) {
            onStrike = !onStrike;
        }
        if (n === 7) {
            currentStriker.runs += 0;
        } else {
            currentStriker.runs += n;
        }
        currentStriker.balls += 1;
        if (n === 4) currentStriker.fours += 1;
        if (n === 6) currentStriker.sixes += 1;

        // Update bowler stats
        let bowler = bowlers[currentBowlerIndex];
        bowler.runs += n === 7 ? 0 : n;
        totalBalls++;
        localStorage.setItem('totalBalls', totalBalls);
        bowler.overs = Math.floor(totalBalls / 6) + "." + (totalBalls % 6);

        // Handle wicket
        if (n === 7) {
            // Mark current batter out and push to full list
            currentStriker.status = "out";
            // allBatters.push(currentStriker); // <-- this keeps track of all batters
            allBattersInInnings.push(currentStriker);

            bowler.wickets += 1;

            let newBatsmanName = prompt("Enter new batsman name");

            // Replace with new batsman in the correct spot
            currentStriker = {
                name: newBatsmanName,
                runs: 0,
                balls: 0,
                fours: 0,
                sixes: 0,
                status: "not out"
            };
            batters[currentStrikerIndex] = currentStriker;
            // allBatters.push(currentStriker); // Add new batter too
            allBattersInInnings.push(currentStriker);

            let strikerId = currentStrikerIndex === 0 ? "S-name" : "NS-name";
            document.getElementById(strikerId).innerHTML = newBatsmanName;
        }
        else {
            let batterName = batters[currentStrikerIndex].name;
            let batterIndex = allBattersInInnings.findIndex(
                (b) => b.name === batterName
            );
            if (batterIndex !== -1) {
                allBattersInInnings[batterIndex].runs = batters[currentStrikerIndex].runs;
                allBattersInInnings[batterIndex].balls = batters[currentStrikerIndex].balls;
                allBattersInInnings[batterIndex].fours = batters[currentStrikerIndex].fours;
                allBattersInInnings[batterIndex].sixes = batters[currentStrikerIndex].sixes;
            }
        }


        // Save updated arrays
        localStorage.setItem('batters', JSON.stringify(batters));
        localStorage.setItem('bowlers', JSON.stringify(bowlers));
        localStorage.setItem('onStrike', onStrike)

        // Update UI for batters
        document.getElementById("S-runs").innerHTML = batters[strikerIndex].runs;
        document.getElementById("S-balls").innerHTML = batters[strikerIndex].balls;
        document.getElementById("S-fours").innerHTML = batters[strikerIndex].fours;
        document.getElementById("S-six").innerHTML = batters[strikerIndex].sixes;

        document.getElementById("NS-runs").innerHTML = batters[nonStrikerIndex].runs;
        document.getElementById("NS-balls").innerHTML = batters[nonStrikerIndex].balls;
        document.getElementById("NS-fours").innerHTML = batters[nonStrikerIndex].fours;
        document.getElementById("NS-six").innerHTML = batters[nonStrikerIndex].sixes;

        // Update UI for bowler
        document.getElementById("B-runs").innerHTML = bowler.runs;
        document.getElementById("B-overs").innerHTML = bowler.overs;
        document.getElementById("B-wickets").innerHTML = bowler.wickets;

        // Update striker's strike rate
        let strikerSR = 0;
        if (batters[strikerIndex].balls > 0) {
            strikerSR = (batters[strikerIndex].runs / batters[strikerIndex].balls) * 100;
        }
        document.getElementById("S-sr").innerText = strikerSR.toFixed(2);

        // Update bowler's economy rate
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
            let bowler = {
                name: newBowlerName,
                overs: 0,
                maidens: 0,
                runs: 0,
                wickets: 0
            };
            bowlers.push(bowler);
            localStorage.setItem('bowlers', JSON.stringify(bowlers));
            currentBowlerIndex = bowlers.length - 1;
            localStorage.setItem('currentBowlerIndex', currentBowlerIndex);
            document.getElementById("B-name").innerHTML = newBowlerName;
        }
        updateDisplay();


    }

    // Attach update function to buttons
    document.getElementById("run0").onclick = () => { update(0); };
    document.getElementById("run1").onclick = () => { update(1); };
    document.getElementById("run2").onclick = () => { update(2); };
    document.getElementById("run3").onclick = () => { update(3); };
    document.getElementById("run4").onclick = () => { update(4); };
    document.getElementById("run6").onclick = () => { update(6); };
    document.getElementById("wicket").onclick = () => { update(7); };

    function updateDisplay() {
        let teamBatting, teamBowling;
        let batters = JSON.parse(localStorage.getItem("batters"));
        let totalRuns = allBattersInInnings.reduce((sum, b) => sum + b.runs, 0);
        let wicketsFallen = allBattersInInnings.filter((b) => b.status === "out").length;

        if (matchDetails.tosswinner === matchDetails.team1name) {
            teamBatting =
                matchDetails.tossdecision === "Bat"
                    ? matchDetails.team1name
                    : matchDetails.team2name;
            teamBowling =
                matchDetails.tossdecision === "Bat"
                    ? matchDetails.team2name
                    : matchDetails.team1name;
        } else {
            teamBatting =
                matchDetails.tossdecision === "Bat"
                    ? matchDetails.team2name
                    : matchDetails.team1name;
            teamBowling =
                matchDetails.tossdecision === "Bat"
                    ? matchDetails.team1name
                    : matchDetails.team2name;
        }

        let scoreString;

        if (innings === 1) {
            scoreString = `${teamBatting} (${totalRuns}/${wicketsFallen}) in ${Math.floor(
                totalBalls / 6
            )}.${totalBalls % 6} overs vs ${teamBowling}`;
        } else {
            scoreString = `${teamBatting} (${totalRuns}/${wicketsFallen}) in ${Math.floor(
                totalBalls / 6
            )}.${totalBalls % 6} overs vs ${teamBowling} (${team1Score}/0)`;
        }



        document.querySelector("h1").textContent = scoreString;

        document.getElementById("S-runs").innerHTML = batters[strikerIndex].runs;
        document.getElementById("S-balls").innerHTML = batters[strikerIndex].balls;
        document.getElementById("S-fours").innerHTML = batters[strikerIndex].fours;
        document.getElementById("S-six").innerHTML = batters[strikerIndex].sixes;

        document.getElementById("NS-runs").innerHTML = batters[nonStrikerIndex].runs;
        document.getElementById("NS-balls").innerHTML = batters[nonStrikerIndex].balls;
        document.getElementById("NS-fours").innerHTML = batters[nonStrikerIndex].fours;
        document.getElementById("NS-six").innerHTML = batters[nonStrikerIndex].sixes;

        let bowlers = JSON.parse(localStorage.getItem("bowlers"));
        let bowler = bowlers[currentBowlerIndex];
        document.getElementById("B-runs").innerHTML = bowler.runs;
        document.getElementById("B-overs").innerHTML = bowler.overs;
        document.getElementById("B-wickets").innerHTML = bowler.wickets;

        let strikerSR = 0;
        if (batters[strikerIndex].balls > 0) {
            strikerSR = (batters[strikerIndex].runs / batters[strikerIndex].balls) * 100;
        }
        document.getElementById("S-sr").innerText = strikerSR.toFixed(2);

        // Update bowler's economy rate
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
    }
}

// SCORECARD PAGE LOGIC
if (document.body.id === "scorecard") {
    matchDetails = JSON.parse(localStorage.getItem('matchDetails')); //get setup details for name
    let allBatters = JSON.parse(localStorage.getItem('allBatters')) || []; // Retrieve all batters
    let allBowlers = JSON.parse(localStorage.getItem('allBowlers')) || []; // Retrieve all bowlers
    function updateScorecard() {
        // Helper function to calculate summary
        function calculateInningsSummary(batters) {
            let totalRuns = 0;
            let totalBalls = 0;
            let wicketsFallen = 0;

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
        // Separate batters and bowlers for each innings
        let firstInningsBatters = allBatters.slice(0, 2);
        let firstInningsBowlers = allBowlers.slice(0, allBowlers.length / 2);
        let secondInningsBatters = allBatters.slice(2, 4);
        let secondInningsBowlers = allBowlers.slice(allBowlers.length / 2);
        //Calculate summary and insert in appropriate team summaries
        let firstInningsSummary = calculateInningsSummary(firstInningsBatters);
        let secondInningsSummary = calculateInningsSummary(secondInningsBatters);
        let team1Name = matchDetails.team1name
        let team2Name = matchDetails.team2name
        //update it here!
        let teamBatting, teamBowling
        let teamOneName = matchDetails.team1name
        let teamTwoName = matchDetails.team2name

        if (matchDetails.tosswinner === matchDetails.team1name) {
            teamBatting = (matchDetails.tossdecision === "Bat") ? teamOneName : teamTwoName;
            teamBowling = (matchDetails.tossdecision === "Bowl") ? teamOneName : teamTwoName;
        }
        else {
            teamBatting = (matchDetails.tossdecision === "Bat") ? teamTwoName : teamOneName;
            teamBowling = (matchDetails.tossdecision === "Bowl") ? teamTwoName : teamOneName;
        }
        // Update display as per the image requirements (on top)
        document.getElementById("team1-summary").innerText = `${teamBatting} (${firstInningsSummary.totalRuns}/${firstInningsSummary.wicketsFallen}) in ${Math.floor(firstInningsSummary.totalBalls / 6)}.${firstInningsSummary.totalBalls % 6} overs`;
        document.getElementById("team2-summary").innerText = `${teamBowling} (${secondInningsSummary.totalRuns}/${secondInningsSummary.wicketsFallen}) in ${Math.floor(secondInningsSummary.totalBalls / 6)}.${secondInningsSummary.totalBalls % 6} overs `;
        // Helper function to populate the batters table
        function populateBattersTable(batters, tableId) {
            const tableBody = document.getElementById(tableId);
            tableBody.innerHTML = ""; // Clear existing data
            batters.forEach(batter => {
                const row = tableBody.insertRow();
                row.insertCell().innerText = batter.name;
                row.insertCell().innerText = batter.runs;
                row.insertCell().innerText = batter.balls;
                row.insertCell().innerText = batter.status;
                row.insertCell().innerText = batter.balls > 0 ? (batter.runs / batter.balls * 100).toFixed(2) : "0.00";
            });
        }
        // Helper function to populate the bowlers table
        function populateBowlersTable(bowlers, tableId) {
            const tableBody = document.getElementById(tableId);
            tableBody.innerHTML = ""; // Clear existing data
            bowlers.forEach(bowler => {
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

