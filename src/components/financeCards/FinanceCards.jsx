

function FinanceCards({head, amount, bgcolor, txtcolor, icon:Icon}) {

    return (
        <>
            <article className="w-full text-[#BBCABF] 
                                bg-linear-to-tr from-[#1C2539] via-[#222B3D] to-[#272F41]
                                rounded-xl p-4 ">
                <div className="flex items-center justify-between text-sm font-medium mb-3">
                    <h3 className="">{head}</h3>
                    <Icon className= {`${txtcolor} text-xl`} />
                </div>
                <h2 className="text-4xl font-bold mt-8 mb-4">
                    { "$" + amount}
                </h2>
                <hr className={`${bgcolor} p-0.5 border-0 mb-5 rounded-2xl`}/>
            </article>
        </>
    )
}

export default FinanceCards;