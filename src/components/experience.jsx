import { useState } from 'react';

export default function Experience(){
    const [exp, setExp] = useState({
        companyName: '',
        positionTitle: '',
        responsibility: '',
        startDate: '',
        endDate: ''
    })
    const [mode, setMode] = useState('Edit');

    function handleEditClick(){
        setMode('Edit');
    }
    
    function handleSubmitClick(event){
        event.preventDefault();
        setMode('Submit');
    }

    function handleInputClick(event){
        const key = event.target.id;
        const newExp = { ...exp, [key]: event.target.value};
        setExp(newExp);
    }

    if(mode === 'Edit'){
        return(
            <div>
                <form onSubmit={handleSubmitClick}>
                    <h1>Experience</h1>
                    <div className="enterInfo">
                        <label htmlFor='companyName'>Company Name</label>
                        <input 
                        type="text" 
                        id="companyName"
                        className="inputBox"
                        value={exp.companyName}
                        onChange={handleInputClick}
                        />
                    </div>

                    <div className="enterInfo">
                        <label htmlFor='positionTitle'>Position Title</label>
                        <input 
                        type="text" 
                        id="positionTitle"
                        className="inputBox"
                        value={exp.positionTitle}
                        onChange={handleInputClick}
                        />
                    </div>

                    <div className="enterInfo">
                        <label htmlFor='responsibility'>Responsibility</label>
                        <input 
                        type="text" 
                        id="responsibility"
                        className="inputBox"
                        value={exp.responsibility}
                        onChange={handleInputClick}
                        />
                    </div>
                    
                    <div className="enterInfo">
                        <label htmlFor='startDate'>Start Date</label>
                        <input 
                        type="text" 
                        id="startDate"
                        className="inputBox"
                        value={exp.startDate}
                        onChange={handleInputClick}
                        />
                    </div>

                    <div className="enterInfo">
                        <label htmlFor='endDate'>End Date</label>
                        <input 
                        type="text" 
                        id="endDate"
                        className="inputBox"
                        value={exp.endDate}
                        onChange={handleInputClick}
                        />
                    </div>
                    
                    <button 
                        type="submit"
                    >
                    Submit
                    </button>
                    
                </form>
            </div>
        )
    }else{
        return(
            <div>
                <p>Company Name: {exp.companyName} </p>
                <p>Position Title: {exp.positionTitle} </p>
                <p>Responsibility: {exp.responsibility} </p>
                <p>Start Date: {exp.startDate} </p>
                <p>End Date: {exp.endDate} </p>
                <button
                    onClick={handleEditClick}
                >
                    Edit
                </button>
             </div>
        )
    }
}