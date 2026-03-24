import './Score.css'

export default function Score(props) {
    return (
        <h3 className="score">Current Score : {props.score}</h3>
    )
}