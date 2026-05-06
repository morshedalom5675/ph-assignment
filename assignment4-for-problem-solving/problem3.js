
const team1 = { name: "Brazil", foul: 5, cardY: 1, cardR: 0 }
const team2 = { name: "Argentina", foul: 7, cardY: 0, cardR: 0 }







function  bestTeam( player1, player2 ) {
    if(typeof player1 !== "object"  ){
        return "Invalid";
    }
    if(typeof player2 !== "object"){
        return "Invalid";
    }
        const result1 = (player1.foul + player1.cardY + player1.cardR);
        const result2 = (player2.foul + player2.cardY + player2.cardR);
        if(result1 < result2){
            return player1.name;
        } else if (result1 > result2){
            return player2.name
        } else if(result1 === result2){
            return  "Tie";
        }
}
const result = bestTeam(team1,team2);
console.log(result)
