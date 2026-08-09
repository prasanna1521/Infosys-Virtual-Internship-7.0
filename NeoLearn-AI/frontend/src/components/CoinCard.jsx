import React from "react";
import "../styles/CoinCard.css";


function CoinCard({xp=0}){


return(

<div className="coin-card">


<div className="coin-icon">
🪙
</div>


<div>

<h2>
{xp}
</h2>

<p>
XP Points
</p>


</div>


</div>

)

}


export default CoinCard;