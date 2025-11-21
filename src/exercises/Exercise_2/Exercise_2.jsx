import { useState } from 'react';
import Profile from './Profile';

export default function Exercise_2() {
    const [visibility, setVisibility] = useState(true);

    return (
        <div id="e2" className="exercises">
            <h1>Exercise 2</h1>
            <div className="profile-container">
                <Profile name="Lola" age="23" isOnline={true} imageUrl="https://cdn-icons-png.flaticon.com/512/8847/8847419.png"/>
                <Profile name="Jorge" age="21" isOnline={false} imageUrl="https://cdn-icons-png.flaticon.com/512/9815/9815472.png"/>
                <Profile name="Paula" age="28" isOnline={false} imageUrl ="https://cdn-icons-png.freepik.com/512/12225/12225935.png"/>
            </div>
        </div>
    )
}