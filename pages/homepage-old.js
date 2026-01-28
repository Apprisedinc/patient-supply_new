import React from 'react'
import Homepage from '../pagefiles/homepage'

const Home = ({cases}) => ( 
  <Homepage cases={cases}/>
)

Home.getInitialProps = async ctx => {

  let props = {};
  // Ask for user data from profile API
  const response = await fetch(process.env.HOST + "/api/cs", {
    credentials: "include",

  });

  if (response.ok) {
    props = response.json();
  }

return props;
};

 
export default Home
