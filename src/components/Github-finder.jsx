import React, { useEffect, useState }   from 'react'

function Github_finder() {
    
  let [username, setusername] = useState(null);
  let [input, setinput] = useState("");
  let [loading, setloading] = useState(false);
  let [error , seterror] = useState('')

  async function githubapi() {
    if (!input.trim()) {
      alert("Please Enter a Github username");
      return;
    }
    try {
      setloading(true);
      seterror("")
      setusername(null);
      const response =await fetch(`https://api.github.com/users/${input}`);
      if(response.status === 404){
        seterror("User not found");
        setloading(false)
        return
      }
      const data = await response.json();
      setusername(data);
      setloading(false);
    } catch (error) {
      console.log("Error something went wrong ", error);
       seterror("Something went wrong");
    } finally {
      setloading(false)
    }
    
  }

    return (
    <div className="h-screen w-screen flex flex-col gap-8 items-center justify-center p-4 bg-black/80 ">
     
      <div>
        <input
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              githubapi();
            }
          }}
          value={input}
          onChange={(e) => setinput(e.target.value)}
          placeholder="Enter your GitHub username"
          className="w-72 p-3 rounded outline-none bg-gray-200"
          type="text"
        />
        <button
          onClick={() => githubapi()}
          className="p-3 ml-2 rounded bg-white hover:bg-gray-100 transition"
        >Search
        </button>
      </div>

     
      {loading && (
        <div className="flex items-center justify-center gap-2">
          <div className="w-10 h-10 rounded-full border-4 border-dashed animate-spin border-white"></div>
          <p className="text-white">Loading...</p>
        </div>
      )}

     
      {error && <p className="text-red-500 text-2xl">{error}</p>}

    
      {username && (
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center text-center space-y-4">
          <img
            className="w-32 h-32 rounded-full border-4 border-slate-300 shadow-md"
            src={username.avatar_url}
            alt="Profile"
          />
          <div>
            <h2 className="text-xl font-bold text-slate-800">{username.name || "No Name Provided"}</h2>
            <p className="text-sm text-slate-500">@{username.login}</p>
          </div>

          <div className="flex justify-center gap-6 text-sm text-slate-700">
            <div>
              <p className="font-semibold">{username.followers}</p>
              <p>Followers</p>
            </div>
            <div>
              <p className="font-semibold">{username.following}</p>
              <p>Following</p>
            </div>
          </div>

          <p className="text-sm text-slate-600 mt-2 px-4">
            {username.bio ? username.bio : "Not Available"}
          </p>
        </div>
      )}
    </div>
    )
}

export default Github_finder
