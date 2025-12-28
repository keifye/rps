        function getComputerChoice()
        {
            let answer=['rock','paper','scissors'];
            let num_equi=answer[Math.floor(Math.random()*3)];
            return num_equi;
        }

        function getHumanChoice()
        {
            let uInput=prompt("Enter rock, paper or scissors:");
            uInput=uInput.toLowerCase();
            return uInput;
        }

        function playRound ()
        {
            let humanScore=0;
            let computerScore=0;
            
            for (let i=0; i<5; i++)
            {
                let human=getHumanChoice();
                let comp=getComputerChoice();

                if (human=='paper' && comp=='scissors')
                {
                computerScore++;
                alert("Computer (" + comp + ") wins this round!");
                }
                else if (human=='rock' && comp=='paper')
                {
                    computerScore++;
                    alert("Computer (" + comp + ") wins this round!");
                }
                else if(human=='scissors' && comp=='rock')
                {
                    computerScore++;
                    alert("Computer (" + comp + ") wins this round!");
                }
                else if (comp=='paper' && human=='scissors')
                {
                    humanScore++;
                    alert("Human (" + human + ") wins this round!");
                }
                else if (comp=='rock' && human=='paper')
                {
                    humanScore++;
                    alert("Human(" + human + ") wins this round!");
                }
                else if (comp=='scissors' && human=='rock')
                {
                    humanScore++;
                    alert("Human(" + human + ") wins this round!");
                }

                else if(human==comp)
                {
                    alert("It's a tie this round!");
                }

                

              
               
            }

            if(humanScore>computerScore)
            {
                alert("You win!");
            }
            else if (computerScore>humanScore)
            {
                alert("Computer wins!");
            }
            else
            {
                alert("It's a tie!");
            }

            
            
        }
        
        
        

        

        playRound();
