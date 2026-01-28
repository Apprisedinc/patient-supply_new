import React from 'react'
import Homepage from '../pagefiles/new-home'

const Home = ({cases}) => ( 
  <Homepage cases={cases || []}/>
)

Home.getInitialProps = async ctx => {
  // For now, return empty cases to get the site running
  // MongoDB connection can be added later
  return { cases: [] };
};

 
export default Home
