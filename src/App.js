import Tag from "./components/Tag";
import Random from "./components/Random"
// import './App.css';

function App() {
  return (
    <div className="bg-gray-400 relative w-full items-center h-screefull flex flex-col">
      <h1 className='font-semibold bg-white text-2xl w-11/12 mx-10 rounded-lg flex text-center justify-center my-3 '>Random GIFs</h1>

      <div className="flex flex-col gap-6 items-center">
        <Random/>
        <Tag/>
      </div>

    </div>
  );
}

export default App;
