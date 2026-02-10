import React, { useState } from 'react';

const ValentineProposal = () => {
    const [yesButtonSize, setYesButtonSize] = useState(100); // Initial size in pixels

    const handleNoClick = () => {
        setYesButtonSize(yesButtonSize + 10); // Increase size by 10 pixels
    };

    return (
        <div style={{ textAlign: 'center', margin: '20px' }}>
            <h2>Can you be my Valentine?</h2>
            <button style={{ fontSize: `${yesButtonSize}px`, margin: '10px' }}>Yes</button>
            <button onClick={handleNoClick} style={{ margin: '10px' }}>No</button>
            <div>
                <h3>Romantic Options:</h3>
                <p>1. A candlelight dinner.</p>
                <p>2. A surprise picnic in the park.</p>
                <p>3. A heartfelt love letter.</p>
            </div>
        </div>
    );
};

export default ValentineProposal;