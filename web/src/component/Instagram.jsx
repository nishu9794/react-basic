import React, { useState } from "react";
import { useEffect } from "react";
import { data } from "react-router-dom";

function Instagram() {
  let [data, setData] = useState([]);
  useEffect(() => {
    fetch("https://api.github.com/users/nishu9794")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setData(data);
      });
  }, []);

  return (
    <div className="text-center ">
      git :{data.following}
      <img src={data.avtar_url} alt="git picture" width={300} />
    </div>
  );
}

export default Instagram;
