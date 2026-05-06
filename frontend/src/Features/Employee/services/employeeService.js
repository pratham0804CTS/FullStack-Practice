var API = 'http://localhost:5293/api/Employee';

// questions , what is pure function 


export async function fetchAll(){
    const response = await fetch(API);

    if(!response.ok){
        throw new Error("No data found");
    }

    const data = await response.json();
    return data;
}




export async function getEmployeesById(id){ 
    // i need to pass here api 
    const response = await fetch(`${API}/${id}`); // waht does async await do internally wth respect to this project , what will happen internally if we make this synchronous

    if(!response.ok){
        throw new Error("employee not found");
    }

    const result = await response.json(); // why await here , i asked this question before also , byut i forgot the ans
    return result;

}
 


// Pages should not know how data is fetched
// Pages call services
// Services talk to the backend
// This keeps React components clean and testable


