const BASE_URL = "https://api.cleansteps.mooo.com";

const checkResponse = (res)=>{
    if(res.ok){
        return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
};

export const signup = (name, email, password)=>{
    return fetch(`${BASE_URL}/signup`, {
       method: "POST",
       headers: {
        "Content-Type": "application/json",
       },
       body: JSON.stringify({name, email, password}), 
}).then(checkResponse);
};

export const signin = (email, password)=>{
    return fetch(`${BASE_URL}/signin`,{
        method: "POST",
        headers:{
            "Content-Type": "application/json",
        },
        body: JSON.stringify({email, password}),
    }).then(checkResponse);
};

export const updateUser = (name, email, token) =>{
    return fetch(`${BASE_URL}/users/me`,{
        method: "PATCH",
        headers:{
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({name, email}),
    }).then(checkResponse);
};

export const getCurrentUser = (token)=>{
    return fetch(`${BASE_URL}/users/me`,{
        method: "GET",
        headers:{
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    }).then(checkResponse)
};

export const createOrder = (clientName, clientPhone, items, status, totalAmount, amountPaid, secondPayment, deliveryDate, deliveryDateSuede, owner, token)=>{
    return fetch(`${BASE_URL}/orders`,{
        method: "POST",
        headers:{
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({clientName, clientPhone, items, status, totalAmount, amountPaid, secondPayment, deliveryDate, deliveryDateSuede, owner}),
    }).then(checkResponse)
};


export const getOrders = (token) =>{
    return fetch(`${BASE_URL}/orders`,{
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    }).then(checkResponse)
};

export const deleteOrder= (orderId, token)=>{
    return fetch(`${BASE_URL}/orders/${orderId}`,{
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
    }).then(checkResponse)
};

export const updateOrderStatus = (orderId, status, secondPayment, token) => {
  return fetch(`${BASE_URL}/orders/${orderId}`, { 
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ 
      status: status, 
      secondPayment: secondPayment 
    }),
  }).then(checkResponse); };



