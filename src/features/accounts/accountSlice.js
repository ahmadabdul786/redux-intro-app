import { createSlice, current } from "@reduxjs/toolkit";
//import { deposit, payLoan, requestLoan, withdraw } from "./accountSlice";

const initialState = {
  balance: 0,
  loan: null,
  loanPurpose: "",
  isLoading: false,
  hideBalance: true,
};
const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    deposit(state, action) {
      state.balance = state.balance + action.payload;
      state.isLoading = false;
    },
    withdraw(state, action) {
      state.balance = state.balance - action.payload;
    },
    requestLoan: {
      prepare(amount, purpose) {
        return {
          payload: { amount, purpose },
        };
      },
      reducer(state, action) {
        state.loan = action.payload.amount;
        state.loanPurpose = action.payload.purpose;
        state.balance = action.payload.amount + state.balance;
      },
    },
    payLoan(state, action) {
      state.balance = state.balance - state.loan;
      state.loan = null;
      state.purpose = "";
    },
    currencyConverting(state) {
      state.isLoading = true;
    },
    hideBalance(state) {
      state.hideBalance = !state.hideBalance;
    },
  },
});

export function deposit(amount, currency) {
  if (currency === "USD") return { type: "account/deposit", payload: amount };
  return async function (dispatch, getState) {
    dispatch({ type: "account/currencyConverting" });
    const res = await fetch(
      `https://api.frankfurter.dev/v1/latest?amount=${amount}base=${currency}&symbols=USD`
    );
    const data = await res.json();
    const convertedAmount = data.rates.USD;
    console.log(convertedAmount);
    dispatch({ type: "account/deposit", payload: convertedAmount });
  };
}

console.log(accountSlice);
export const { withdraw, requestLoan, payLoan, hideBalance } =
  accountSlice.actions;
export default accountSlice.reducer;
// const initialStateAccounts = {
//   balance: 0,
//   loan: 0,
//   loanPurpose: "",
//   isLoading: false,
// };
// export default function accountReducer(state = initialStateAccounts, action) {
//   switch (action.type) {
//     case "account/deposit":
//       return {
//         ...state,
//         balance: state.balance + action.payload,
//         isLoading: false,
//       };
//     case "account/withdraw":
//       return {
//         ...state,
//         balance: state.balance - action.payload,
//       };
//     case "account/requestLoan":
//       // if (state.balance > 0) return state;
//       return {
//         ...state,
//         loan: action.payload.amount,
//         loanPurpose: action.payload.purpose,
//         balance: state.balance - action.payload.amount,
//       };
//     case "account/payLoan":
//       if (state.loan === 0) return state;

//       return {
//         ...state,

//         balance: state.balance + state.loan,
//         loan: 0,
//         loanPurpose: "",
//       };
//     case "account/currencyConverting":
//       return {
//         ...state,
//         isLoading: true,
//       };
//     default:
//       return state;
//   }
// }

// export function deposit(amount, currency) {
//   if (currency === "USD") return { type: "account/deposit", payload: amount };
//   return async function (dispatch, getState) {
//     dispatch({ type: "account/currencyConverting" });
//     const res = await fetch(
//       `https://api.frankfurter.dev/v1/latest?amount=${amount}base=${currency}&symbols=USD`
//     );
//     const data = await res.json();
//     const convertedAmount = data.rates.USD;
//     console.log(convertedAmount);
//     dispatch({ type: "account/deposit", payload: convertedAmount });
//   };
// }

// export function withdraw(amount) {
//   return { type: "account/withdraw", payload: amount };
// }

// export function requestLoan(amount, purpose) {
//   return { type: "account/requestLoan", payload: { amount, purpose } };
// }

// export function payLoan() {
//   return {
//     type: "account/payLoan",
//   };
// }
