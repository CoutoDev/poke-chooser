
function App() {

  return (
    <section className="p-4 flex gap-2">
      <div className="pokeball text-2xl w-10 h-10 border-2 rounded-full hover:animate-pulse">
        <div className="bg-red-500 w-full h-5 rounded-t-full"></div>
        <div className="middle-line w-full border relative flex items-center justify-center">
          <div className="middle-circle absolute z-10 w-2 h-2 bg-black rounded-full flex items-center justify-center">
            <div className="middle-circle z-10 w-1 h-1 bg-white rounded-full"></div>
          </div>
        </div>
        <div className="w-full h-5 rounded-b-full"></div>
      </div>
    </section>
  )
}

export default App
