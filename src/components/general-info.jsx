import {useState} from 'react';

export default function General_info(){
    const [info, setInfo] = useState({
        name: '',
        phoneNumber: '',
        email: ''
    });
    const [mode, setMode] = useState('Edit');

    function handleSubmitClick(event){
        event.preventDefault();
        setMode('Submit');
    }

    function handleEditClick(){
        setMode('Edit');
    }

    function handleNameClick(event){
        const newName = event.target.value;
        setInfo(prevInfo=>({
            ...prevInfo,
            name: newName
        }));
    }

    function handleEmailClick(event){
        const newInfo = { ...info, email: event.target.value};
        setInfo(newInfo);
    }

    function handlePhoneClick(event){
        const newInfo = { ...info, phoneNumber: event.target.value};
        setInfo(newInfo);
    }

    if(mode === 'Edit'){
        return(
        <div>
            <form onSubmit={handleSubmitClick}>
                <h1>General Info</h1>
                <div className='enterInfo'>
                    <label htmlFor='userName'>Name</label>
                    <input 
                    type="text" 
                    id="userName"
                    className="inputBox"
                    value={info.name}
                    onChange={handleNameClick}
                    />
                </div>

                <div className='enterInfo'>
                    <label htmlFor='userPhone'>Phone</label>
                    <input 
                    type="text" 
                    id="userPhone"
                    className="inputBox"
                    value={info.phoneNumber}  
                    onChange={handlePhoneClick}
                    />
                </div>

                <div className='enterInfo'>
                    <label htmlFor='userEmail'>Email</label>
                    <input 
                    type="text" 
                    id="userEmail"
                    className="inputBox"
                    value={info.email}
                    onChange={handleEmailClick}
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
                <p>Name: {info.name} </p>
                <p>Phone: {info.phoneNumber} </p>
                <p>Email: {info.email} </p>
                <button
                    onClick={handleEditClick}
                >
                    Edit
                </button>
            </div>
            
        )
    }
}