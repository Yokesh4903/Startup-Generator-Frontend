import "./AgentCard.css";

function AgentCard({

    icon,

    title,

    selected,

    onClick

}){

    return(

        <div

            className={

                selected

                ?

                "agent-card selected"

                :

                "agent-card"

            }

            onClick={onClick}

        >

            <div className="agent-icon">

                {icon}

            </div>

            <h3>

                {title}

            </h3>

            <p>

                {

                    selected

                    ?

                    "Selected"

                    :

                    "Click to select"

                }

            </p>

        </div>

    );

}

export default AgentCard;