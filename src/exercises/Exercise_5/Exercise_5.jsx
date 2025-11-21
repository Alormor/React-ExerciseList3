import{ useState } from 'react';
import Card from './Card';

export default function Exercise_5() {
    return (
    <div id="e5" className='exercises'>
        <h1>Exercise 5</h1>
        <div className='card'>
            <Card title="Welcome">
                <p>This is the card's content.</p>
                <button>Click here</button>
            </Card>

            <Card title="Farewell">
                <img src="https://t3.ftcdn.net/jpg/05/56/39/48/360_F_556394862_xCfYiUthsWmokR5Nx7OlAJzzVJovgWSQ.jpg" alt="goodbye" />
            </Card>
        </div>

    </div>
    )
}