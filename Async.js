// //Async Await
// async function BookTicket() {

//     //1. Open Book MY Show - 2s    
//     await wait(2000);
//     console.log("Open BMS");

//     //2. Select the Movie - 3s
//     await wait(3000);
//     console.log("Select Movie");
    
//     //3. Select the seat - 4s
//     await wait(2000);
//     console.log("Select Seat");

//     //4. Book the tickets - 1s
//     await wait(1000);
//     console.log("Book Tickets");
// }

// BookTicket();
//-------------------------------------------------------------------------------

function wait(ms, shouldFail = false) { 
  return new Promise((resolve, reject) => { 
    setTimeout(() => { 
      if (shouldFail) { 
        reject(new Error("errorMsg: BMS is not found")); 
      } else { 
        resolve(); 
      } 
    }, ms);
  });
} 
async function Bookticket(){
  try{
    await wait(2000, true);
    console.log("Open Book my show - 2 sec");

    await wait(4000);
    console.log("Serach for movie - 4 sec");

    await wait(3000);
    console.log("Teckect Booked - 3sec");
  }
  catch(er){
    console.log(er.message);
  }
  finally {
    console.log("Close phone");
  }
}

Bookticket();