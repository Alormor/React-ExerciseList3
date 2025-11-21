export default function Profile({name, age, isOnline, imageUrl}){

    return(
        <div className="profile">
            <div className="profile-header">
                <img className="profile-image" src={imageUrl} style={{
                filter: isOnline? 'grayscale(0%)':'grayscale(100%)'
            }}/>

                <div className="online" style={{
                    backgroundColor: isOnline? "green" : "red"
                }}></div>
            </div>

            <p>{name} - {age}</p>
        </div>
    )
}