import "./App.css";
const App = () => {


  const users=[
    {
    Plant:"Snake Plant",
    Light: "low-bright",
    Water:"2 Weeks",
    Difficulty:"Easy"
  },

  {
    Plant: "Monstera",
    Light:"Bright indirect",
    Water:"7days",
    Difficulty:"Medium"
  },
  
  {
    Plant:"Spider plant",
    Light:"Bright",
    Water:"4 days",
    Difficulty:"Easy"
  },

  {
    Plant:"Peace Lily",
    Light:"24 hrs",
    Water:"5 days",
    Difficulty: "Medium"
  }]

  



  return(
    <>
   <table>
    <thead>
      <tr>
        <th>Plant</th>
        <th>Light</th>
        <th>Water</th>
        <th>Difficulty</th>
      </tr>
    </thead> 
    <tbody>
          {users.map((item, index) => {
            return <tr>
              <td>{item.Plant}</td>
              <td>{item.Light}</td>
              <td>{item.Water}</td>
              <td>{item.Difficulty}</td>
              </tr>
          })}
        </tbody>
   </table>
    </>
  )
}

export default App;