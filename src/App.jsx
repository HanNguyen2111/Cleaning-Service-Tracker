import './App.css'
import SideBar from './components/SideBar.jsx'
import Calendar from './pages/Calendar.jsx';

function App() {
  return (
    <>
    
      <SideBar />
      <div className="main-content">
        <Calendar />
      </div>
   
    </>
  );
}
export default App;

