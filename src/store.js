import { createStore } from "redux";

//initial state 

const InitialState = {
    user: {
        username: "RahulRamesh",
        balance: 2500
    }
};

//Actions
export const addMoney = (amt) => ({
    type: "addMoney",
    payload: amt
});

export const removeMoney = (amt) => ({
    type: "removeMoney",
    payload : amt
});

//Reducer

 function reducer(state = InitialState, action) {
    switch(action.type) {
        case "addMoney": 
        return {
            user: {
                username: state.user.username,
                balance: state.user.balance + action.payload
            }
        };

        case "removeMoney":
            return {
                user:{
                    username: state.user.username,
                    balance: state.user.balance - action.payload
                }
            };

            default: 
            return state;
    }
}

const store = createStore(reducer);
export default store;