// import { Suspense, useState } from 'react';
import { ToastContainer, toast} from 'react-toastify';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faCartShopping} from "@fortawesome/free-solid-svg-icons";

import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import CardBody from "./components/CardBody";
import Footer from "./components/Footer";
import { useState, Suspense, useEffect } from "react";


function App() {

  // getting data
  const [data, setData] = useState([]); 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/data.json");
        const json = await response.json();
        setData(json);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };

    fetchData();
  }, []);


  // updating data
  function clickedCard(id) {
    setData(prev =>
      prev.map(item =>
      item.id === id ? { ...item, status: "In-Progress" } : item)
  );
    storeProgress(id)
  }



  // progress counter
  const [progressCounter, setProgressCounter] = useState(0)
  const [store, setStore] = useState([])

function storeProgress(id) {
  const value = data.find(item => item.id === id)
  setStore(prev => {
    const updated = prev.some(p => p.id === value.id) ? prev : [...prev, value]
    setProgressCounter(updated.length) 
    return updated
  })
  toast('In Progress ...')
}


// completed task
const [complete, setComplete] = useState([])
const [countResolve, setCountResolve] = useState(0)

function handleComplete(id){
  const completeList = data.find(item => item.id === id)
  setComplete(prev => {
    const saveList = [...prev, completeList]
    setCountResolve(saveList.length)

    setStore(prev => {
      const updatedAfterResolve = prev.filter(item => item.id !== id);
      setProgressCounter(updatedAfterResolve.length);
      return updatedAfterResolve;
    });

    setData(prev => prev.filter(item => item.id !== id))

    return saveList
  })
  toast('Problem Resolved!')
}


 
  return (
  <>
    <NavBar></NavBar>
    <Hero progress={progressCounter} resolve={countResolve}></Hero>
    <Suspense fallback={<div className="flex justify-center items-center mt-5"><span className="loading loading-infinity loading-xl mx-auto"></span></div>}>
      <CardBody props={data} onCardClick={clickedCard} progressList={store} completedList={complete} onClickComplete={handleComplete}></CardBody>
    </Suspense>
    <Footer></Footer>
    <ToastContainer></ToastContainer>
  </>
  )
}

export default App;