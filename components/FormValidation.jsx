import React, { useRef } from 'react';
export default function FormValidation(){
    const[email,setEmail]=useState('');
    const [error,setError]=useState('');

    const validate=()=>{
        if (!email.includes('@')){
            setError('Invalid email address');
            return false;
        }
        setError('');
        return true;
    };
    const handleSubmit=(e)=>{
        e.preventDefault();
        if (validate()){
            alert(`submitted email: ${email}`);
        }
    };
    return(
        <form onSubmit={handleSubmit}>
            <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            />
            {error && <p style={{color:'red'}}>{error}</p>}
            <button type="submit">Submit</button>
        </form>
    );
}