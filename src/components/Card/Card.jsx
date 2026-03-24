import './Card.css'

export default function Card(props) {
    return (
        <>
        <div style={{cursor: 'pointer'}}>
            <img src={props.img} width="25%"/>
            <h2>{props.name}</h2>
        </div>
        </>
    )
}