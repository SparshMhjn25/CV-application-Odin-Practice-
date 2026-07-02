import { useState} from 'react';

export  default function Education(){
    const [edu, setEdu] = useState({
        schoolName: '',
        title: '',
        date: ''
    });
    const [mode, setMode] = useState('Edit');

    function handleEditClick(){
        setMode('Edit');
    }

    function handleSubmitClick(event){
        event.preventDefault();
        setMode('Submit');
    }

    function handleInputClick(event){
        if(event.target.id === 'schoolName'){
            const newEdu = { ...edu, schoolName: event.target.value};
            setEdu(newEdu);
        }
        if(event.target.id === 'title'){
            const newEdu = { ...edu, title: event.target.value};
            setEdu(newEdu);
        }
        if(event.target.id === 'date'){
            const newEdu = { ...edu, date: event.target.value};
            setEdu(newEdu);
        }
    }

    if(mode === 'Submit'){
        return(
            <div>
                <p>School Name: {edu.schoolName} </p>
                <p>Title of Study: {edu.title} </p>
                <p>Date: {edu.date} </p>
                <button
                    onClick={handleEditClick}
                >
                    Edit
                </button>
            </div>
        )
    }else{
        return(
            <div>
                <form onSubmit={handleSubmitClick}>
                    <h1>Education</h1>
                    <div className='enterInfo'>
                        <label htmlFor='schoolName'>School Name</label>
                        <input 
                        type="text" 
                        id= "schoolName"
                        className="inputBox"
                        value={edu.schoolName}
                        onChange={handleInputClick}
                        />
                    </div>
                    
                    <div className='enterInfo'>
                        <label htmlFor='title'>Title of Study</label>
                        <input 
                        type="text" 
                        id="title"
                        className="inputBox"
                        value={edu.title}  
                        onChange={handleInputClick}
                        />
                    </div>

                    <div className='enterInfo'>
                        <label htmlFor='date'>Date</label>
                        <input 
                        type="text" 
                        id="date"
                        className="inputBox"
                        value={edu.date}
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
    }

}