import { useState } from 'react'

import FinanceCards from './components/financeCards/FinanceCards'
import PieChart from './components/piechart/PieChart'
import Transaction from './components/transactionform/Transaction'
import TransactionHistory from './components/transactionhistory/TransactionHistory'

import { MdAttachMoney } from "react-icons/md";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaArrowTrendDown } from "react-icons/fa6";

import './App.css'

function App() {

  const [transactionArr, setTransactionArr] = useState([]);
  
  const balance = transactionArr.reduce((acc, t) => {
    return t.type === "income"
      ? acc + Number(t.money)
      : acc - Number(t.money);
  }, 0);

  const income = transactionArr
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + Number(t.money), 0);

  const expence = transactionArr
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.money), 0);


  return (
    <>
      <section className='mt-5 mx-5 grid grid-cols-1 md:grid-cols-3 gap-5'>
        <FinanceCards amount={balance} head="Total Balance" icon={MdAttachMoney} bgcolor="bg-[#19aee8]" txtcolor="text-[#19aee8]" />
        <FinanceCards amount={income} head="Total Income" icon={FaArrowTrendUp} bgcolor="bg-[#4EDEA3]" txtcolor="text-[#4EDEA3]" />
        <FinanceCards amount={expence} head="Total Expenses" icon={FaArrowTrendDown} bgcolor="bg-[#FFB2B7]" txtcolor="text-[#FFB2B7]" />
      </section>

      <section className='my-5 mx-5 grid grid-cols-1'>
        <PieChart transactionArr={transactionArr} />
      </section>

      <section className='my-5 mx-5 grid grid-cols-1 gap-5 md:grid-cols-2'>
        <Transaction setTransactionArr={setTransactionArr} />
        <TransactionHistory transactionArr={transactionArr} />
      </section>

    </>
  )
}

export default App
