// function App() {
//   return (
//     <>
//       <h1 className="text-3xl font-bold">Register</h1>
//     </>
//   )
// }

// export default App // I tested the browser here Alain

function App() {
  return (
    <form className="max-w-sm mx-auto mt-10 p-6 rounded-xl shadow-lg bg-gray-200">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <label className="flex flex-col">
        <span>First Name: </span>
        <input type="text" className="border py-1 px-2" />
      </label>
      <label className="flex flex-col">
        <span>Last Name: </span>
        <input type="text" className="border py-1 px-2" />
      </label>
      <label className="flex flex-col">
        <span>Email: </span>
        <input type="email" className="border py-1 px-2" />
      </label>
      <label className="flex flex-col">
        <span>Age: </span>
        <input type="number" className="border py-1 px-2" />
      </label>
      <label className="flex flex-col">
        <span>Password: </span>
        <input type="password" className="border py-1 px-2" />
      </label>
      <label className="flex flex-col">
        <span>Confirm Password: </span>
        <input type="password" className="border py-1 px-2" />
      </label>
      <input type="submit" className="border py-1 px-2 mt-3 w-full" />
    </form>
  )
}

export default App