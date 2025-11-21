export default function Card({title, children}){
    return (
        <div className="card-wrapper">
            <h2>{title}</h2>
            {children}
        </div>
    )
}