import "./Users.css";
const Users = () => {


  const data=[
    {
    "login": "mojombo",
    "node_id": "MDQ6VXNlcjE=",
    "avatar_url": "https://avatars.githubusercontent.com/u/1?v=4",
    "html_url": "https://github.com/mojombo"
    
  },
  {
    "login": "defunkt",
    "node_id": "MDQ6VXNlcjI=",
    "avatar_url": "https://avatars.githubusercontent.com/u/2?v=4",
    "html_url": "https://github.com/defunkt"
  },
  {
    "login": "pjhyett",
    "node_id": "MDQ6VXNlcjM=",
    "avatar_url": "https://avatars.githubusercontent.com/u/3?v=4",
    "html_url": "https://github.com/pjhyett"
  },
  {
    "login": "wycats",
    "node_id": "MDQ6VXNlcjQ=",
    "avatar_url": "https://avatars.githubusercontent.com/u/4?v=4",
    "html_url": "https://github.com/wycats"
  },
  {
    "login": "ezmobius",
    "node_id": "MDQ6VXNlcjU=",
    "avatar_url": "https://avatars.githubusercontent.com/u/5?v=4",
    "html_url": "https://github.com/ezmobius"
  },
  {
    "login": "ivey",
    "node_id": "MDQ6VXNlcjY=",
    "avatar_url": "https://avatars.githubusercontent.com/u/6?v=4",
    "html_url": "https://github.com/ivey"
  },
  {
    "login": "evanphx",
    "node_id": "MDQ6VXNlcjc=",
    "avatar_url": "https://avatars.githubusercontent.com/u/7?v=4",
    "html_url": "https://github.com/evanphx"
  },
  {
    "login": "vanpelt",
    "node_id": "MDQ6VXNlcjE3",
    "avatar_url": "https://avatars.githubusercontent.com/u/17?v=4",
    "html_url": "https://github.com/vanpelt"
  },
  {
    "login": "wayneeseguin",
    "node_id": "MDQ6VXNlcjE4",
    "avatar_url": "https://avatars.githubusercontent.com/u/18?v=4",
    "html_url": "https://github.com/wayneeseguin"
    
  }]

  



  return(
    <>
   <table>
    <thead>
      <tr>
            <th>Login</th>
            <th>Node ID</th>
            <th>Avatar</th>
            <th>GitHub URL</th>
      </tr>
    </thead> 
    <tbody>
  {data.map((item, index) => {
    return (
      <tr key={index}>
  <td>{item.login}</td>
  <td>{item.node_id}</td>
  <td>
    <img src={item.avatar_url} alt={item.login} width="50" />
  </td>
  <td>
  <a
    href={`https://github.com/${item.login}`}
    target="_blank"
    rel="noopener noreferrer"
  >
    View Profile
  </a>
</td>
</tr>
    );
  })}
</tbody>
   </table>
    </>
  )
}

export default Users;