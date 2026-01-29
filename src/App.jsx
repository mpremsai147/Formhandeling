import './App.css';
import { BasicForm } from './components/BasicForm'; 
import UncontrolledForm from './components/UncontrolledForm';
import FormValidation from './components/FormValidation';
import MultiStepForm from './components/MultiStepForm';

function App() {
  return (
    <div>
      <BasicForm />
      <UncontrolledForm />
      <FormValidation />
      <MultiStepForm />
    </div>
  );
}

export default App;
