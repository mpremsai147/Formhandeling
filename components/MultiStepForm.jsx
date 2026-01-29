import React, { useState } from 'react';

export default function MultiStepForm() {
    const [step, setStep] = useState(1);
    const [data, setData] = useState({
        name: '',
        age: '',
        email: ''
    });

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const next = () => setStep(step + 1);
    const prev = () => setStep(step - 1);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(JSON.stringify(data, null, 2));
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* STEP 1 */}
            {step === 1 && (
                <>
                    <input
                        name="name"
                        value={data.name}
                        onChange={handleChange}
                        placeholder="Name"
                    />
                    <button type="button" onClick={next}>Next</button>
                </>
            )}

            {/* STEP 2 */}
            {step === 2 && (
                <>
                    <input
                        name="age"
                        value={data.age}
                        onChange={handleChange}
                        placeholder="Age"
                    />
                    <button type="button" onClick={prev}>Previous</button>
                    <button type="submit">Submit</button>
                </>
            )}
        </form>
    );
}