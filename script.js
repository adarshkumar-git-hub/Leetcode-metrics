document.addEventListener("DOMContentLoaded", ()=>{

    let search = document.getElementById("search");
    let searchcircle = document.getElementById("search-circle");
    let errorMessage = document.getElementById("error-message");
    let pichart = document.getElementById("picharts");
    let easylabel = document.getElementById("easy-label");
    let mediumlabel = document.getElementById("medium-label");
    let hardlabel = document.getElementById("hard-label");
    let cardscontainer = document.getElementById("cards-container");
    

    function validateUsername(username) {
        if(username.trim() === "") {
            alert("Enter the username")
            return false;
        }
        return true;
    }

    function displayData(solved, total, circle, label) {
        let percent = (solved/total)*100;
        pichart.style.display = "flex";
        circle.style.setProperty("--p", `${percent}%`)
        label.innerText = `${solved}/${total}`;
    }

    function parseUserData(data) {
        let totalsolvedques = data.totalSolved;
        let totalques = data.totalQuestions;
        let easy = data.easySolved;
        let totaleasy = data.totalEasy;
        let medium = data.mediumSolved;
        let totalmedium = data.totalMedium;
        let hard = data.hardSolved;
        let totalhard = data.totalHard;
        let acceptanceRate = data.acceptanceRate;
        let rank = data.ranking;

        let c1 = document.querySelector(".c1");
        let c2 = document.querySelector(".c2");
        let c3 = document.querySelector(".c3");

        displayData(easy, totaleasy, c1, easylabel);
        displayData(medium, totalmedium, c2, mediumlabel);
        displayData(hard, totalhard, c3, hardlabel);

        cardsData = [
            {
                label:"Your Rank",
                value:rank
            },
            {
                label:"Total Question Solved",
                value:totalsolvedques
            },
            {
                label:"Acceptance Rate",
                value:acceptanceRate
            }
        ]

        cardscontainer.style.display = "flex";
        cardscontainer.innerHTML = cardsData.map(
            (data)=>{
                return `<div class="card">${data.label} : ${data.value}</div>`
            }
        ).join("");

    }


    async function fetchUserDetails(username) {
        const url = "https://leetcode-stats-api.herokuapp.com/";

        try{
            searchcircle.style.display = "block";
            search.innerText = "Searching...";
            search.disabled = true;

            let response = await fetch(url+username);

            if(!response.ok) {
                throw new Error("Something is wrong with the API");
            }

            let data =await response.json();
            if(data.status === "error") {
                throw new Error("User does not exist!");
            }

            parseUserData(data);
        }
        catch(e){
            errorMessage.innerText = e.message;
            errorMessage.style.cssText = "font-size:18px; color:white; font-weight:600";
            console.log(e);
        }
        finally{
            searchcircle.style.display = "none";
            search.innerText = "Search";
            search.disabled = false;
        }
    }

    search.addEventListener('click', ()=>{
        pichart.style.display = "none";
        errorMessage.style.display = "none";
        cardscontainer.style.display = "none";

        let username = document.getElementById("username").value;

        if(validateUsername(username)) {
            fetchUserDetails(username);
        }
        
    });

});

