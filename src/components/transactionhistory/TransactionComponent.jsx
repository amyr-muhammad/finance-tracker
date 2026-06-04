import { RiMoneyDollarCircleFill } from "react-icons/ri";
import { FaTrashAlt } from "react-icons/fa";
import { useState } from "react";


function TransactionComponent({ transactionArr }) {

    return (
        <>
            {

            transactionArr.map((t, index) => (

                <li key={index} className="group flex items-center justify-between p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all">
                    {/* Left side */}
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                            <RiMoneyDollarCircleFill className={`text-3xl ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`} />
                        </div>
                        <p className="font-medium">{t.title}</p>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-4">
                        <span className={`font-mono ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>{t.money}</span>
                        <button className="opacity-0 group-hover:opacity-100 p-2 hover:text-red-400 transition-all">
                            <FaTrashAlt />
                        </button>
                    </div>

                </li >
            ))}

        </>
    )
}

export default TransactionComponent;